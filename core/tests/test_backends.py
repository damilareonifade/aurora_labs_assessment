"""Each backend against a mocked SDK client: request shape and response parsing."""
from __future__ import annotations

import unittest
from types import SimpleNamespace as NS

from src.config import Settings
from src.services.backends import ToolResult, TurnEnd
from src.services.backends.anthropic_backend import AnthropicConversation
from src.services.backends.openai_backend import OpenAIConversation

TOOLS = [{"name": "find_homes", "description": "d", "input_schema": {"type": "object"}}]
HISTORY = [{"role": "user", "content": "hi"}]


def settings(**kw):
    return Settings(_env_file=None, **kw)


async def collect(conversation):
    items = [i async for i in conversation.next_turn()]
    return items[:-1], items[-1]


class Anthropic(unittest.IsolatedAsyncioTestCase):
    def client(self, stop_reason, content):
        requests = []

        class Stream:
            async def __aenter__(self):
                return self

            async def __aexit__(self, *exc):
                return False

            @property
            async def text_stream(self):
                yield "Hel"
                yield "lo"

            async def get_final_message(self):
                return NS(stop_reason=stop_reason, content=content)

        def stream(**request):
            requests.append(request)
            return Stream()

        return NS(beta=NS(messages=NS(stream=stream))), requests

    async def test_tool_turn(self):
        blocks = [NS(type="tool_use", id="t1", name="find_homes", input={"limit": 1})]
        client, requests = self.client("tool_use", blocks)
        conversation = AnthropicConversation(client, settings(), ["stable", "today"], HISTORY, TOOLS)
        texts, end = await collect(conversation)
        self.assertEqual(texts, ["Hel", "lo"])
        self.assertEqual((end.stop, end.tool_calls[0].args), ("tool_use", {"limit": 1}))
        conversation.add_tool_results([ToolResult("t1", "row")])
        self.assertEqual([m["role"] for m in conversation.messages], ["user", "assistant", "user"])
        self.assertIs(conversation.messages[1]["content"], blocks)
        request = requests[0]
        self.assertIn("cache_control", request["system"][0])
        self.assertNotIn("cache_control", request["system"][1])
        self.assertEqual(request["fallbacks"], "default")

    async def test_incomplete_tool_calls_are_not_returned(self):
        blocks = [NS(type="tool_use", id="t1", name="find_homes", input={})]
        client, _ = self.client("max_tokens", blocks)
        _, end = await collect(AnthropicConversation(client, settings(), ["s"], HISTORY, TOOLS))
        self.assertEqual(end, TurnEnd("truncated", []))


class OpenAI(unittest.IsolatedAsyncioTestCase):
    def client(self, *chunks):
        async def create(**request):
            async def stream():
                for delta, finish in chunks:
                    yield NS(choices=[NS(delta=delta, finish_reason=finish)])

            return stream()

        return NS(chat=NS(completions=NS(create=create)))

    async def test_fragmented_tool_call(self):
        def fragment(call_id, name, args):
            call = NS(index=0, id=call_id, function=NS(name=name, arguments=args))
            return NS(content=None, tool_calls=[call])

        client = self.client(
            (fragment("c1", "find_homes", '{"li'), None),
            (fragment(None, None, 'mit": 2}'), "tool_calls"),
        )
        conversation = OpenAIConversation(client, settings(), ["a", "b"], HISTORY, TOOLS)
        _, end = await collect(conversation)
        self.assertEqual((end.stop, end.tool_calls[0].name, end.tool_calls[0].args),
                         ("tool_use", "find_homes", {"limit": 2}))
        conversation.add_tool_results([ToolResult("c1", "row")])
        self.assertEqual([m["role"] for m in conversation.messages], ["system", "user", "assistant", "tool"])

    async def test_bad_json_arguments(self):
        call = NS(index=0, id="c1", function=NS(name="find_homes", arguments="{oops"))
        client = self.client((NS(content=None, tool_calls=[call]), "tool_calls"))
        _, end = await collect(OpenAIConversation(client, settings(), ["a"], HISTORY, TOOLS))
        self.assertIsNone(end.tool_calls[0].args)


if __name__ == "__main__":
    unittest.main()
