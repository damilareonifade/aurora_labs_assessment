"""Property handlers: the live source for prices and availability. Read-only."""
from __future__ import annotations

import re

from pydantic import Field, field_validator
from sqlalchemy import func, select

from src.db.models import Development, Home
from src.db.postgres import session

from ._base import FilterInput

NO_DATA = [{"error": "No property data is loaded, so prices and availability are unknown. Offer the contact."}]


class DevelopmentFilterInput(FilterInput):
    development: str | None = None
    available_only: bool = False


class HomeFilterInput(FilterInput):
    development: str | None = None
    unit: str | None = None
    home_type: str | None = None
    bedrooms: int | None = None
    max_price_ngn: int | None = None
    min_size_sqm: int | None = None
    include_unavailable: bool = False
    limit: int = Field(20, ge=1, le=100)

    @field_validator("unit", "home_type", mode="before")
    @classmethod
    def _text(cls, v):
        return str(v).strip().lower() if v is not None else v


def naira(amount: int | None) -> str | None:
    # Formatted here so the model never has to count zeros.
    return f"₦{amount:,}" if amount else None


def _words(name: str) -> set[str]:
    roman = {"1": "i", "2": "ii"}
    return {roman.get(w, w) for w in re.findall(r"[a-z0-9]+", name.lower())} - {"aurora"}


async def _resolve(wanted: str | None) -> tuple[list[str], list[dict]]:
    """(matching development names, error rows). Whole words, so 'Signature I' is not 'Signature II'."""
    async with session() as db:
        names = list(await db.scalars(select(Development.name).order_by(Development.name)))
    if not names:
        return [], NO_DATA
    if not wanted:
        return names, []
    words = _words(wanted)
    matches = [n for n in names if words and words <= _words(n)]
    exact = [n for n in matches if words == _words(n)]
    if not matches:
        return [], [{"error": f"No development matches '{wanted}'. The developments are: {', '.join(names)}."}]
    return exact or matches, []


async def get_developments(filters: DevelopmentFilterInput) -> list[dict]:
    """One row per development, with a line for each kind of home in it."""
    names, errors = await _resolve(filters.development)
    if errors:
        return errors
    total = func.sum(Home.quantity)
    available = Home.status == "available"
    query = (
        select(
            Development.name, Development.street, Development.completion, Development.features,
            Home.home_type, Home.bedrooms,
            func.min(Home.size_sqm).label("size_from"), func.max(Home.size_sqm).label("size_to"),
            total.label("total"),
            func.coalesce(total.filter(available), 0).label("available"),
            func.coalesce(total.filter(Home.status == "reserved"), 0).label("reserved"),
            func.min(Home.price_ngn).filter(available).label("price_from"),
            func.max(Home.price_ngn).filter(available).label("price_to"),
        )
        .join(Home, Home.development == Development.name)
        .where(Development.name.in_(names))
        .group_by(Development.name, Home.home_type, Home.bedrooms)
        .order_by(Development.completion.desc(), Development.name, Home.home_type)
    )
    async with session() as db:
        rows = (await db.execute(query)).mappings().all()
    out: dict[str, dict] = {}
    for r in rows:
        d = out.setdefault(r["name"], {
            "development": r["name"], "street": r["street"], "completion": r["completion"],
            "features": r["features"], "homes_total": 0, "homes_available": 0, "home_types": [],
        })
        d["homes_total"] += int(r["total"])
        d["homes_available"] += int(r["available"])
        sizes = {s for s in (r["size_from"], r["size_to"]) if s}
        d["home_types"].append({
            "home_type": r["home_type"], "bedrooms": r["bedrooms"],
            "size_sqm": " to ".join(map(str, sorted(sizes))) or None,
            "total": int(r["total"]), "available": int(r["available"]), "reserved": int(r["reserved"]),
            "price_from": naira(r["price_from"]), "price_to": naira(r["price_to"]),
        })
    for d in out.values():
        d["status"] = "selling" if d["homes_available"] else "sold out"
    return [d for d in out.values() if d["homes_available"] or not filters.available_only]


async def find_homes(filters: HomeFilterInput) -> list[dict]:
    """Individual homes, cheapest first."""
    names, errors = await _resolve(filters.development)
    if errors:
        return errors
    columns = (Home.development, Home.unit, Home.floor, Home.position, Home.home_type, Home.bedrooms,
               Home.size_sqm, Home.price_ngn, Home.status, Home.quantity)
    query = select(*columns, func.count().over().label("total_matching")).where(Home.development.in_(names))
    if filters.unit:
        query = query.where(func.lower(Home.unit) == filters.unit)
    if filters.home_type:
        query = query.where(Home.home_type == filters.home_type)
    if filters.bedrooms is not None:
        query = query.where(Home.bedrooms == filters.bedrooms)
    if filters.max_price_ngn is not None:
        query = query.where(Home.price_ngn <= filters.max_price_ngn)
    if filters.min_size_sqm is not None:
        query = query.where(Home.size_sqm >= filters.min_size_sqm)
    # Asking about one unit should answer even when it is sold.
    if not (filters.include_unavailable or filters.unit):
        query = query.where(Home.status == "available")
    query = query.order_by(Home.price_ngn.nulls_last(), Home.development, Home.unit).limit(filters.limit)
    async with session() as db:
        rows = (await db.execute(query)).mappings().all()
    found = []
    for r in rows:
        home = {k: v for k, v in dict(r).items() if v is not None and k != "price_ngn"}
        home["price"] = naira(r["price_ngn"])
        found.append(home)
    return found
