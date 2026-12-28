"""OpenAI Chat Completions, or any compatible endpoint (OPENAI_BASE_URL)."""
from __future__ import annotations

import json
import uuid
from typing import AsyncIterator

from openai import AsyncOpenAI

from src.config import Settings

from .base import Backend, Conversation, ToolCall, ToolResult, TurnEnd


def _to_openai_tools(tools: list[dict]) -> list[dict]:
    return [
        {"type": "function", "function": {
            "name": t["name"], "description": t["description"], "parameters": t["input_schema"],
        }}
        for t in tools
    ]


def _parse_args(raw: str) -> dict | None:
    try:
        value = json.loads(raw or "{}")
    except json.JSONDecodeError:
        return None
    return value if isinstance(value, dict) else None


class OpenAIConversation(Conversation):
    def __init__(self, client, settings: Settings, system: list[str], history: list[dict], tools: list[dict]):
        self._client = client
        self._settings = settings
        self._tools = _to_openai_tools(tools)
        self.messages = [{"role": "system", "content": "\n\n".join(system)}, *[dict(m) for m in history]]

    async def next_turn(self) -> AsyncIterator[str | TurnEnd]:
        request = {
            "model": self._settings.openai_model,
            "messages": self.messages,
            "max_completion_tokens": self._settings.max_output_tokens,
            "stream": True,
        }
        if self._tools:
            request["tools"] = self._tools

        text = ""
        finish = None
        calls: dict[int, dict] = {}
        async for chunk in await self._client.chat.completions.create(**request):
            if not chunk.choices:
                continue
            choice = chunk.choices[0]
            finish = choice.finish_reason or finish
            if choice.delta.content:
                text += choice.delta.content
                yield choice.delta.content
            for delta in choice.delta.tool_calls or []:  # arrives in fragments, keyed by index
                call = calls.setdefault(delta.index, {"id": "", "name": "", "args": ""})
                call["id"] = delta.id or call["id"]
                if delta.function:
                    call["name"] += delta.function.name or ""
                    call["args"] += delta.function.arguments or ""

        for call in calls.values():
            call["id"] = call["id"] or f"call_{uuid.uuid4().hex}"

        if finish == "length":
            stop = "truncated"
        elif finish == "content_filter":
            stop = "refusal"
        elif calls:  # some compatible servers report "stop" alongside tool calls
            stop = "tool_use"
        else:
            stop = "end" if finish == "stop" else "error"

        ordered = [calls[i] for i in sorted(calls)] if stop == "tool_use" else []
        assistant: dict = {"role": "assistant", "content": text or None}
        if ordered:
            assistant["tool_calls"] = [
                {"id": c["id"], "type": "function", "function": {"name": c["name"], "arguments": c["args"]}}
                for c in ordered
            ]
        self.messages.append(assistant)
        yield TurnEnd(stop, [ToolCall(c["id"], c["name"], _parse_args(c["args"])) for c in ordered])

    def add_tool_results(self, results: list[ToolResult]) -> None:
        self.messages += [
            {"role": "tool", "tool_call_id": r.call_id, "content": r.content} for r in results
        ]


class OpenAIBackend(Backend):
    def __init__(self, settings: Settings) -> None:
        if not settings.openai_api_key and not settings.openai_base_url:
            raise RuntimeError("Set OPENAI_API_KEY, or OPENAI_BASE_URL for a local server.")
        self._settings = settings
        self._client = AsyncOpenAI(
            api_key=settings.openai_api_key or "local", base_url=settings.openai_base_url or None
        )

    def start(self, system: list[str], history: list[dict], tools: list[dict]) -> Conversation:
        return OpenAIConversation(self._client, self._settings, system, history, tools)
