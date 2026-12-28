"""
The provider interface. A backend only knows how to run ONE model turn and how to
record tool results in its own message format. The tool loop lives once, in
services/agent.py, so providers cannot drift apart in behaviour.
"""
from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import AsyncIterator, Literal

Stop = Literal["end", "tool_use", "truncated", "refusal", "error"]


@dataclass(frozen=True)
class ToolCall:
    id: str
    name: str
    args: dict | None  # None = the model sent arguments that are not a JSON object


@dataclass(frozen=True)
class ToolResult:
    call_id: str
    content: str
    is_error: bool = False


@dataclass(frozen=True)
class TurnEnd:
    stop: Stop
    tool_calls: list[ToolCall] = field(default_factory=list)


class Conversation(ABC):
    @abstractmethod
    def next_turn(self) -> AsyncIterator[str | TurnEnd]:
        """Yield text as it streams, then exactly one TurnEnd."""

    @abstractmethod
    def add_tool_results(self, results: list[ToolResult]) -> None:
        """Answer every tool call of the last turn."""


class Backend(ABC):
    @abstractmethod
    def start(self, system: list[str], history: list[dict], tools: list[dict]) -> Conversation:
        """history: [{role, content}] ending with the user's new message. tools: catalog definitions."""
