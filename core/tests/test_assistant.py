"""The test questions name only offered tools."""
import json
import unittest
from pathlib import Path

from src.db.tools.catalog import ASSISTANT_TOOLS

CORE = Path(__file__).resolve().parent.parent


class Shipped(unittest.TestCase):
    def test_test_queries_only_name_offered_tools(self):
        offered = {t.name for t in ASSISTANT_TOOLS}
        for name in ("test_queries.json", "safety_queries.json"):
            for case in json.loads((CORE / name).read_text()):
                self.assertLessEqual({*case.get("must_call", []), *case.get("must_not_call", [])}, offered)


if __name__ == "__main__":
    unittest.main()
