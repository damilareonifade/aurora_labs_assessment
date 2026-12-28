"""
What the model sees, and that schemas match the code that validates them.

Changed a tool description or schema on purpose? Regenerate the snapshot and review its diff:
    UPDATE_TOOL_SNAPSHOT=1 .venv/bin/python -m unittest tests.test_tool_catalog
"""
from __future__ import annotations

import json
import os
import unittest
from pathlib import Path

from src.db.tools import TOOL_DEFINITIONS, execute_tool
from src.db.tools.catalog import ALL_TOOLS
from src.db.tools.registry import ToolContext

SNAPSHOT = Path(__file__).parent / "snapshots" / "tool_definitions.json"
FORBIDDEN_ARGS = {"user_id", "user_token", "role", "userId"}


def property_names(schema):
    if isinstance(schema, dict):
        for key, value in schema.items():
            if key == "properties" and isinstance(value, dict):
                yield from value.keys()
            yield from property_names(value)
    elif isinstance(schema, list):
        for item in schema:
            yield from property_names(item)


class CatalogShape(unittest.TestCase):
    def test_every_definition_is_well_formed(self):
        for d in TOOL_DEFINITIONS:
            self.assertTrue(d.get("description"), d["name"])
            self.assertEqual(d["input_schema"].get("type"), "object", d["name"])

    def test_model_never_supplies_identity(self):
        for d in TOOL_DEFINITIONS:
            self.assertFalse(FORBIDDEN_ARGS & set(property_names(d["input_schema"])), d["name"])

    def test_schema_matches_input_model(self):
        for tool in ALL_TOOLS:
            if tool.input_model is not None:
                self.assertEqual(
                    set(tool.definition["input_schema"]["properties"]),
                    set(tool.input_model.model_fields),
                    tool.name,
                )

    def test_definitions_match_snapshot(self):
        current = {d["name"]: d for d in TOOL_DEFINITIONS}
        if os.environ.get("UPDATE_TOOL_SNAPSHOT"):
            SNAPSHOT.write_text(json.dumps(current, indent=2, sort_keys=True) + "\n")
        self.assertEqual(json.loads(SNAPSHOT.read_text()), current)


class Dispatcher(unittest.IsolatedAsyncioTestCase):
    async def test_unknown_tool_is_reported(self):
        rows = await execute_tool("drop_everything", {}, ToolContext("u"))
        self.assertIn("no tool called", rows[0]["error"])

    async def test_invalid_write_input_is_reported_not_run(self):
        ctx = ToolContext("u")
        for bad in ({}, {"question": ""}, {"question": "x", "user_id": "other"}):
            rows = await execute_tool("escalate_to_human", bad, ctx)
            self.assertIn("Invalid input", rows[0]["error"], bad)

class WriteInputs(unittest.TestCase):
    def test_empty_string_means_omitted(self):
        from pydantic import ValidationError

        from src.db.tools.escalation import EscalateInput

        self.assertEqual(EscalateInput(question="x", contact="").contact, "")
        with self.assertRaises(ValidationError):
            EscalateInput(question="")


class LenientFilters(unittest.TestCase):
    def test_bad_optional_filters_are_dropped(self):
        from src.db.tools.homes import HomeFilterInput

        f = HomeFilterInput(bedrooms="any", development="", limit=9999, unit="102")
        self.assertEqual((f.bedrooms, f.development, f.limit, f.unit), (None, None, 20, "102"))


if __name__ == "__main__":
    unittest.main()
