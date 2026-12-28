"""Stand-ins for the model and the embedding provider."""
from __future__ import annotations

import hashlib

from src.services.backends import Backend, Conversation, ToolCall, TurnEnd


class FakeConversation(Conversation):
    def __init__(self, script):
        self.script = list(script)
        self.results: list = []

    async def next_turn(self):
        text, calls, stop = self.script.pop(0)
        if text:
            yield text
        yield TurnEnd(stop, calls)

    def add_tool_results(self, results):
        self.results.append(results)


class FakeBackend(Backend):
    """script: one (text, tool_calls, stop) per model turn."""

    def __init__(self, *script):
        self.script = script
        self.started: list = []

    def start(self, system, history, tools):
        self.conversation = FakeConversation(self.script)
        self.started.append({"history": history, "tools": [t["name"] for t in tools]})
        return self.conversation


def say(text):
    return (text, [], "end")


def use(*calls, text=""):
    return (text, [ToolCall(f"c{i}", name, args) for i, (name, args) in enumerate(calls)], "tool_use")


class FakeEmbeddings:
    """Bag-of-words hashing: texts that share words get similar vectors."""

    def __init__(self, dimension):
        self.dimension = dimension

    async def embed(self, texts, input_type):
        vectors = []
        for text in texts:
            v = [0.001] * self.dimension
            for word in text.lower().split():
                v[int(hashlib.sha1(word.strip(".,?").encode()).hexdigest(), 16) % self.dimension] += 1.0
            vectors.append(v)
        return vectors
