from __future__ import annotations

import unittest
from unittest.mock import ANY, AsyncMock, patch

from src.db.tools.ask_user import ASK_USER_SENTINEL
from src.db.tools.registry import ToolContext
from src.services.agent import MAX_TOOL_ROUNDS, AgentService, result_content

from .fakes import FakeBackend, say, use

ADMIN = ToolContext("user")
CREATE = ("escalate_to_human", {"question": "x"})


async def run(backend, ctx=ADMIN, rows=None):
    execute = AsyncMock(side_effect=rows or (lambda name, args, c, *_: [{"ok": name}]))
    with patch("src.services.agent.execute_tool", execute):
        events = [e async for e in AgentService(backend).stream_chat("hi", [], ctx)]
    return events, execute


def text(events):
    return "".join(e.data["text"] for e in events if e.type == "token")


class Loop(unittest.IsolatedAsyncioTestCase):
    async def test_runs_tools_then_answers(self):
        backend = FakeBackend(use(("get_developments", {}), text="Looking."), say("Done."))
        events, execute = await run(backend)
        self.assertEqual(text(events), "Looking.\n\nDone.")
        self.assertEqual([e.data["status"] for e in events if e.type == "step"], ["running", "done"])
        execute.assert_awaited_once_with("get_developments", {}, ADMIN, ANY)
        self.assertEqual(backend.conversation.results[0][0].content, '{"ok": "get_developments"}')

    async def test_the_same_write_runs_once(self):
        backend = FakeBackend(use(CREATE, CREATE), use(CREATE), say("Created."))
        _, execute = await run(backend)
        self.assertEqual(execute.await_count, 1)
        self.assertTrue(backend.conversation.results[1][0].is_error)

    async def test_failed_write_may_be_retried(self):
        backend = FakeBackend(use(CREATE), use(CREATE), say("Created."))
        _, execute = await run(backend, rows=[[{"error": "boom"}], [{"created": True}]])
        self.assertEqual(execute.await_count, 2)

    async def test_ask_user_ends_the_turn_and_blocks_other_calls(self):
        questions = [{"question": "Which?", "multiSelect": False, "options": []}]
        backend = FakeBackend(use(CREATE, ("ask_user", {})), say("never"))
        events, execute = await run(backend, rows=[[{ASK_USER_SENTINEL: {"questions": questions}}]])
        self.assertEqual(execute.await_count, 1)
        self.assertEqual(execute.await_args.args[0], "ask_user")
        self.assertEqual(events[-1].type, "question")
        self.assertIn("Which?", text(events))

    async def test_truncated_turn_runs_no_tools(self):
        backend = FakeBackend(("", [], "truncated"))
        events, execute = await run(backend)
        execute.assert_not_awaited()
        self.assertIn("cut off", text(events))

    async def test_stops_after_max_rounds(self):
        backend = FakeBackend(*[use(("get_developments", {}))] * MAX_TOOL_ROUNDS)
        events, _ = await run(backend)
        self.assertIn("ran out of steps", text(events))

    def test_large_results_are_capped(self):
        content = result_content([{"x": "a" * 1000}] * 100)
        self.assertLess(len(content), 21_000)
        self.assertIn("more rows omitted", content)


if __name__ == "__main__":
    unittest.main()
