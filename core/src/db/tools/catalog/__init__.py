"""
The tool catalog: every tool the agent can call, collected from the area modules.

Adding a tool = add one entry to the right area module (or a new module listed here).
"""
from __future__ import annotations

from ..registry import Tool
from . import core, homes

ALL_TOOLS: list[Tool] = [*core.TOOLS, *homes.TOOLS]

TOOLS_BY_NAME: dict[str, Tool] = {}
for _tool in ALL_TOOLS:
    # A duplicate would silently shadow another tool, so refuse to start.
    if _tool.name in TOOLS_BY_NAME:
        raise RuntimeError(f"Duplicate tool name in catalog: {_tool.name!r}")
    TOOLS_BY_NAME[_tool.name] = _tool

TOOL_DEFINITIONS: list[dict] = [t.definition for t in ALL_TOOLS]

# What each chat offers the model. A tool in the catalog but not listed here is never offered.
_PUBLIC_NAMES = ["search_knowledge_base", "get_developments", "find_homes", "escalate_to_human"]
ASSISTANT_TOOLS: list[Tool] = [TOOLS_BY_NAME[n] for n in [*_PUBLIC_NAMES, "ask_user"]]
PUBLIC_TOOLS: list[Tool] = [TOOLS_BY_NAME[n] for n in _PUBLIC_NAMES]  # the public website

