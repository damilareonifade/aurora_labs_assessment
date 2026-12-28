"""
The agent as a LangGraph graph:

    START -> model -> tools -> model -> ... -> END
                                  \-> give_up (too many rounds)

"model" streams one turn from the LLM; "tools" runs what it asked for. The graph knows
the system prompt and the tools are passed in per turn. identity
(ToolContext) goes straight to the dispatcher and is never part of anything the model writes.
"""
from __future__ import annotations

import json
import logging
from dataclasses import dataclass
from typing import AsyncIterator, TypedDict

from langgraph.config import get_stream_writer
from langgraph.graph import END, START, StateGraph

from src.db.tools import execute_tool
from src.db.tools.ask_user import ASK_USER, ASK_USER_SENTINEL, questions_as_prose
from src.db.tools.catalog import ALL_TOOLS
from src.db.tools.registry import Tool, ToolContext
from src.services.backends import Backend, Conversation, ToolCall, ToolResult, TurnEnd
from src.services.prompts import system_blocks
from src.services.punctuation import DashFilter

logger = logging.getLogger(__name__)

# A write often needs look up -> create -> verify, plus a retry.
MAX_TOOL_ROUNDS = 8
_MAX_RESULT_CHARS = 20_000

_STOP_MESSAGES = {
    "refusal": "I can't help with that request.",
    "truncated": "My answer was cut off because it grew too long. Try asking for less at once.",
    "error": "Something went wrong while generating the answer. Please try again.",
}
_EXHAUSTED = (
    "I ran out of steps before finishing. Anything reported as done above did happen; "
    "please check before asking me to repeat it."
)


@dataclass(frozen=True)
class Event:
    type: str  # "token" | "step" | "question"
    data: dict


def result_content(rows: list[dict]) -> str:
    """Tool rows as the text the model reads, capped so one tool cannot flood the context."""
    kept: list[str] = []
    size = 0
    for row in rows:
        line = json.dumps(row, default=str, ensure_ascii=False)
        if size + len(line) > _MAX_RESULT_CHARS:
            kept.append(f"[{len(rows) - len(kept)} more rows omitted; narrow the filters]")
            break
        kept.append(line)
        size += len(line)
    return "\n".join(kept) if kept else "No records found."


class State(TypedDict):
    conversation: Conversation
    ctx: ToolContext
    tools: dict[str, Tool]         # only these can run
    end: TurnEnd | None            # how the last model turn finished
    asked: bool                    # ask_user ended the turn
    rounds: int
    step: int
    done_writes: frozenset[str]
    tail: str                      # last character sent, to separate text from different rounds


def _say(text: str) -> None:
    get_stream_writer()(Event("token", {"text": text}))


async def call_model(state: State) -> dict:
    end: TurnEnd | None = None
    tail, first = state["tail"], True
    async for item in state["conversation"].next_turn():
        if isinstance(item, TurnEnd):
            end = item
            continue
        if first and tail and not tail.isspace():
            _say("\n\n")
        first = False
        tail = item[-1:] or tail
        _say(item)
    if end is None:
        raise RuntimeError("backend ended a turn without TurnEnd")
    if end.stop in _STOP_MESSAGES:
        _say(("\n\n" if tail else "") + _STOP_MESSAGES[end.stop])
    return {"end": end, "tail": tail}


async def run_tools(state: State) -> dict:
    write = get_stream_writer()
    calls = state["end"].tool_calls
    # ask_user ends the turn, so nothing else in the same batch may run: a write
    # must not happen while we are still asking the user about it.
    asking = any(c.name == ASK_USER for c in calls)
    results: list[ToolResult] = []
    step, done_writes = state["step"], set(state["done_writes"])

    for call in calls:
        if asking and call.name != ASK_USER:
            results.append(ToolResult(call.id, "Not run: waiting for the user's answer.", True))
            continue
        # Not just hidden: a tool that was not offered is never run.
        tool = state["tools"].get(call.name)
        if tool is None:
            results.append(ToolResult(call.id, "Not run: that tool is not available here.", True))
            continue
        signature = json.dumps([call.name, call.args], sort_keys=True, default=str)
        if tool.mutating and signature in done_writes:
            results.append(ToolResult(call.id, "Not run: this exact change was already made.", True))
            continue

        step += 1
        info = {"id": step, "tool": call.name, "label": tool.label}
        write(Event("step", {**info, "status": "running"}))
        rows = await _run(call, state["ctx"], state["tools"])
        failed = bool(rows) and "error" in rows[0]
        write(Event("step", {**info, "status": "failed" if failed else "done"}))

        if rows and ASK_USER_SENTINEL in rows[0]:
            questions = rows[0][ASK_USER_SENTINEL]["questions"]
            _say(("\n\n" if state["tail"] else "") + questions_as_prose(questions))
            write(Event("question", {"questions": questions}))
            return {"asked": True, "step": step}
        if tool.mutating and not failed:
            done_writes.add(signature)
        results.append(ToolResult(call.id, result_content(rows), failed))

    state["conversation"].add_tool_results(results)
    return {"step": step, "done_writes": frozenset(done_writes), "rounds": state["rounds"] + 1}


async def _run(call: ToolCall, ctx: ToolContext, tools: dict[str, Tool]) -> list[dict]:
    if call.args is None:
        return [{"error": "The arguments were not valid JSON. Send them again."}]
    return await execute_tool(call.name, call.args, ctx, tools)


async def give_up(state: State) -> dict:
    logger.warning("hit MAX_TOOL_ROUNDS=%d", MAX_TOOL_ROUNDS)
    _say(("\n\n" if state["tail"] else "") + _EXHAUSTED)
    return {}


def _after_model(state: State) -> str:
    end = state["end"]
    return "tools" if end.tool_calls and end.stop not in _STOP_MESSAGES else END


def _after_tools(state: State) -> str:
    if state["asked"]:
        return END
    return "give_up" if state["rounds"] >= MAX_TOOL_ROUNDS else "model"


def build_graph():
    graph = StateGraph(State)
    graph.add_node("model", call_model)
    graph.add_node("tools", run_tools)
    graph.add_node("give_up", give_up)
    graph.add_edge(START, "model")
    graph.add_conditional_edges("model", _after_model, ["tools", END])
    graph.add_conditional_edges("tools", _after_tools, ["model", "give_up", END])
    graph.add_edge("give_up", END)
    return graph.compile()


GRAPH = build_graph()


class AgentService:
    def __init__(self, backend: Backend) -> None:
        self._backend = backend

    async def stream_chat(
        self, message: str, history: list[dict], ctx: ToolContext,
        system: list[str] | None = None, tools: list[Tool] | None = None,
    ) -> AsyncIterator[Event]:
        """The turn's events, with em dashes removed from the text people read."""
        tools = ALL_TOOLS if tools is None else tools
        conversation = self._backend.start(
            system or system_blocks(), [*history, {"role": "user", "content": message}],
            [t.definition for t in tools],
        )
        state: State = {
            "conversation": conversation, "ctx": ctx, "tools": {t.name: t for t in tools},
            "end": None, "asked": False, "rounds": 0, "step": 0, "done_writes": frozenset(), "tail": "",
        }
        dashes = DashFilter()
        async for event in GRAPH.astream(
            state, {"recursion_limit": 2 * MAX_TOOL_ROUNDS + 5}, stream_mode="custom"
        ):
            if event.type == "token":
                if text := dashes.feed(event.data["text"]):
                    yield Event("token", {"text": text})
                continue
            if rest := dashes.flush():
                yield Event("token", {"text": rest})
            yield event
        if rest := dashes.flush():
            yield Event("token", {"text": rest})
