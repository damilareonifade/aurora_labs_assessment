"""
The tool registry's building blocks.

A tool is ONE entry: the schema the model sees, the input model that validates what it
sends, the handler, and how the caller's identity reaches the handler. Entries live in
src/db/tools/catalog/<area>.py and are collected in catalog/__init__.py.

Security invariant: user_id reaches a handler only through ToolContext, which the
server fills. It is never part of a tool's input schema, so the model cannot supply or
override it.
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Awaitable, Callable

# Where a tool's data comes from; used to label log lines.
POSTGRES = "POSTGRES"
LOCAL = "LOCAL"


@dataclass(frozen=True)
class ToolContext:
    """Whose data a tool works on. Filled server-side, never from model output."""

    user_id: str


Runner = Callable[[ToolContext, dict], Awaitable[list[dict]]]


@dataclass(frozen=True)
class Tool:
    name: str
    run: Runner
    definition: dict
    label: str                      # shown in the UI while the tool runs
    transport: str = POSTGRES
    mutating: bool = False          # changes something; never repeated within a turn
    input_model: type | None = None


def db_scoped(model: type, handler: Callable[..., Any], definition: dict, **meta) -> Tool:
    """handler(filters=model(**input)) - data that is the same whoever asks."""

    async def run(ctx: ToolContext, args: dict) -> list[dict]:
        return await handler(filters=model(**args))

    return _tool(run, definition, POSTGRES, model, meta)


def user_scoped(model: type, handler: Callable[..., Any], definition: dict, **meta) -> Tool:
    """handler(user_id=..., filters=...) - data that depends on who is asking."""

    async def run(ctx: ToolContext, args: dict) -> list[dict]:
        return await handler(user_id=ctx.user_id, filters=model(**args))

    return _tool(run, definition, POSTGRES, model, meta)


def custom(definition: dict, run: Runner, transport: str = LOCAL, **meta) -> Tool:
    """A tool with its own runner, for anything the standard shapes do not fit."""
    return _tool(run, definition, transport, None, meta)


def _tool(run: Runner, definition: dict, transport: str, model: type | None, meta: dict) -> Tool:
    return Tool(definition["name"], run, definition, transport=transport, input_model=model, **meta)
