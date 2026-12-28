"""
Reads core/data/*.csv, checks every row, and replaces the property tables. Used by
scripts/seed.py and the tests. Nothing is written unless every row is valid.
"""
from __future__ import annotations

import csv
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, ValidationError, field_validator, model_validator
from sqlalchemy import delete, insert

from .models import Development as DevelopmentTable, Home as HomeTable
from .postgres import transaction

DATA_DIR = Path(__file__).resolve().parents[2] / "data"


class DataError(Exception):
    """Every problem found in the files, one per line."""


class Row(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    @model_validator(mode="before")
    @classmethod
    def _empty_cells_are_omitted(cls, data):
        return {k: v for k, v in data.items() if v not in ("", None)}


class Development(Row):
    development: str
    street: str
    completion: str
    features: str = ""


class Home(Row):
    development: str
    unit: str | None = None
    floor: int | None = None
    position: str | None = None
    home_type: Literal["apartment", "penthouse", "terrace", "home"]
    bedrooms: int | None = Field(None, ge=1)
    size_sqm: int | None = Field(None, ge=1)
    price_ngn: int | None = Field(None, gt=0)
    status: Literal["available", "reserved", "sold"]
    quantity: int = Field(1, ge=1)

    @field_validator("price_ngn", mode="before")
    @classmethod
    def _plain_number(cls, v):
        # Accept what a spreadsheet shows: ₦450,000,000.00
        return v.replace("₦", "").replace(",", "").strip().removesuffix(".00") if isinstance(v, str) else v

    @field_validator("home_type", "status", mode="before")
    @classmethod
    def _any_case(cls, v):
        return v.strip().lower() if isinstance(v, str) else v

    @model_validator(mode="after")
    def _consistent(self):
        if self.status != "sold" and self.price_ngn is None:
            raise ValueError(f"price_ngn is needed for a home that is {self.status}")
        if self.unit and self.quantity != 1:
            raise ValueError("quantity must be 1 (or empty) when unit is set")
        return self


def _read(path: Path, model: type[Row], errors: list[str]) -> list[tuple[int, Row]]:
    if not path.is_file():
        errors.append(f"{path.name}: file not found in {path.parent}")
        return []
    rows = []
    with path.open(newline="", encoding="utf-8-sig") as handle:  # -sig: Excel adds a BOM
        reader = csv.DictReader(handle)
        missing = {n for n, f in model.model_fields.items() if f.is_required()} - set(reader.fieldnames or [])
        if missing:
            errors.append(f"{path.name}: missing column(s): {', '.join(sorted(missing))}")
            return []
        for line, raw in enumerate(reader, start=2):
            if not any(raw.values()):
                continue
            if None in raw:  # more cells than headings, usually an unquoted comma
                errors.append(f'{path.name} line {line}: too many cells. Put "quotes" around text with commas.')
                continue
            try:
                rows.append((line, model(**raw)))
            except ValidationError as exc:
                for e in exc.errors():
                    field = ".".join(map(str, e["loc"]))
                    errors.append(f"{path.name} line {line}: {field + ': ' if field else ''}{e['msg']}")
    return rows


def read_files(folder: Path = DATA_DIR) -> tuple[list[Development], list[Home]]:
    errors: list[str] = []
    developments = _read(folder / "developments.csv", Development, errors)
    homes = _read(folder / "homes.csv", Home, errors)

    names: set[str] = set()
    for line, d in developments:
        if d.development in names:
            errors.append(f"developments.csv line {line}: '{d.development}' is listed twice")
        names.add(d.development)
    seen: set[tuple[str, str]] = set()
    for line, h in homes:
        if names and h.development not in names:
            errors.append(f"homes.csv line {line}: '{h.development}' is not in developments.csv")
        if h.unit:
            if (h.development, h.unit) in seen:
                errors.append(f"homes.csv line {line}: unit {h.unit} of {h.development} is listed twice")
            seen.add((h.development, h.unit))
    if not errors and (empty := names - {h.development for _, h in homes}):
        errors.append(f"homes.csv: no homes listed for {', '.join(sorted(empty))}")
    if not errors and not names:
        errors.append("developments.csv has no rows")
    if errors:
        raise DataError("\n".join(errors))
    return [d for _, d in developments], [h for _, h in homes]


async def load(developments: list[Development], homes: list[Home]) -> None:
    """Replace all property data in one transaction: readers see the old set or the new."""
    async with transaction() as db:
        await db.execute(delete(DevelopmentTable))  # homes go with them
        await db.execute(insert(DevelopmentTable), [
            {"name": d.development, "street": d.street, "completion": d.completion, "features": d.features}
            for d in developments
        ])
        await db.execute(insert(HomeTable), [h.model_dump() for h in homes])
