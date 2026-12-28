"""Property tools: prices, units and availability. Never answered from the knowledge base."""
from __future__ import annotations

from ..homes import DevelopmentFilterInput, HomeFilterInput, find_homes, get_developments
from ..registry import Tool, db_scoped

_DEVELOPMENT = {"type": "string", "description": "Name or part of it, e.g. 'Zahra' or 'Signature II'. Omit for all."}

TOOLS: list[Tool] = [
    db_scoped(
        DevelopmentFilterInput, get_developments,
        {
            "name": "get_developments",
            "description": (
                "LIVE overview of the properties. One row per development: street, completion, status "
                "(selling or sold out), features, how many homes there are and are available, and for each "
                "home type the bedrooms, size and price range of the available ones. Call it to list the "
                "properties, to say how much an apartment or penthouse at a property costs, or for counts. "
                "Use find_homes instead for particular units or a search by budget or size. "
                "'completion' is the published completion date: never say a building is finished or ready to "
                "move into unless its features say Delivered."
            ),
            "input_schema": {
                "type": "object",
                "properties": {
                    "development": _DEVELOPMENT,
                    "available_only": {"type": "boolean", "description": "Leave out sold-out developments."},
                },
            },
        },
        label="Looking up properties",
    ),
    db_scoped(
        HomeFilterInput, find_homes,
        {
            "name": "find_homes",
            "description": (
                "LIVE search for individual homes, cheapest first: unit number, floor, position, type, "
                "bedrooms, size, price and status. Returns available homes only unless you ask otherwise or "
                "name a unit. Call it for a budget, a size, a bedroom count, or a question about a particular "
                "unit. A row without a unit number stands for 'quantity' identical homes. No rows means "
                "nothing matches the filters."
            ),
            "input_schema": {
                "type": "object",
                "properties": {
                    "development": _DEVELOPMENT,
                    "unit": {"type": "string", "description": "Unit number, e.g. '102'."},
                    "home_type": {"type": "string", "enum": ["apartment", "penthouse", "terrace", "home"]},
                    "bedrooms": {"type": "integer"},
                    "max_price_ngn": {"type": "integer", "description": "Budget in naira, e.g. 500000000."},
                    "min_size_sqm": {"type": "integer"},
                    "include_unavailable": {"type": "boolean", "description": "Also sold and reserved homes."},
                    "limit": {"type": "integer", "description": "Maximum rows, 1-100. Default 20."},
                },
            },
        },
        label="Searching homes",
    ),
]
