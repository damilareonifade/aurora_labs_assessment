"""Claude, through the official Anthropic SDK."""
from __future__ import annotations

from typing import AsyncIterator

from anthropic import AsyncAnthropic

from src.config import Settings

from .base import Backend, Conversation, ToolCall, ToolResult, TurnEnd

_FALLBACK_BETA = "server-side-fallback-2026-07-01"
_CACHE = {"type": "ephemeral"}
_STOPS = {
    "end_turn": "end", "stop_sequence": "end", "tool_use": "tool_use", "refusal": "refusal",
    "max_tokens": "truncated", "model_context_window_exceeded": "truncated",
}


class AnthropicConversation(Conversation):
    def __init__(self, client, settings: Settings, system: list[str], history: list[dict], tools: list[dict]):
        self._client = client
        self._settings = settings
        stable, *rest = system
        self._system = [{"type": "text", "text": stable, "cache_control": _CACHE}]
        self._system += [{"type": "text", "text": t} for t in rest]
        self._tools = tools
        self.messages = [dict(m) for m in history]

    def _request(self) -> dict:
        s = self._settings
        request = {
            "model": s.claude_model,
            "max_tokens": s.max_output_tokens,
            "system": self._system,
            "tools": self._tools,
            "messages": self.messages,
            "cache_control": _CACHE,  # also cache the growing conversation
        }
        if s.claude_fallbacks:
            request["betas"] = [_FALLBACK_BETA]
            request["fallbacks"] = "default"
        return request

    async def next_turn(self) -> AsyncIterator[str | TurnEnd]:
        async with self._client.beta.messages.stream(**self._request()) as stream:
            async for text in stream.text_stream:
                yield text
            message = await stream.get_final_message()

        # The whole content goes back unchanged: thinking blocks must be preserved.
        self.messages.append({"role": "assistant", "content": message.content})
        stop = _STOPS.get(message.stop_reason, "error")
        calls = []
        if stop == "tool_use":  # tool calls from any other stop may be incomplete
            calls = [
                ToolCall(b.id, b.name, b.input if isinstance(b.input, dict) else None)
                for b in message.content if b.type == "tool_use"
            ]
        yield TurnEnd(stop, calls)

    def add_tool_results(self, results: list[ToolResult]) -> None:
        # All results of a turn go in ONE user message.
        self.messages.append({"role": "user", "content": [
            {"type": "tool_result", "tool_use_id": r.call_id, "content": r.content, "is_error": r.is_error}
            for r in results
        ]})


class AnthropicBackend(Backend):
    def __init__(self, settings: Settings) -> None:
        self._settings = settings
        # With no key in settings the SDK uses its own sources (env var or `ant auth login`).
        self._client = AsyncAnthropic(api_key=settings.anthropic_api_key or None)

    def start(self, system: list[str], history: list[dict], tools: list[dict]) -> Conversation:
        return AnthropicConversation(self._client, self._settings, system, history, tools)
