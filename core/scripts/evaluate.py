"""
Run the questions in test_queries.json, or the file named as the argument, against the real model and check where each answer came
from: python -m scripts.evaluate   (needs seeded documents and model keys; costs a little)
"""
from __future__ import annotations

import asyncio
import json
import re
import sys
from pathlib import Path

from src.config import USER_ID, get_settings
from src.db import postgres
from src.db.tools.catalog import ASSISTANT_TOOLS
from src.db.tools.registry import ToolContext
from src.services.agent import AgentService
from src.services.backends import create_backend
from src.services.embeddings import create_embeddings
from src.services.pii import redact_secrets
from src.services.prompts import system_blocks
from src.services.vector_store import VectorStore, set_vector_store


async def main() -> int:
    settings = get_settings()
    await postgres.connect(settings.database_url, settings.embedding_dimension)
    set_vector_store(VectorStore(settings, create_embeddings(settings)))
    agent = AgentService(create_backend(settings))
    failures = 0
    try:
        for case in json.loads((Path(__file__).resolve().parent.parent / (sys.argv[1] if len(sys.argv) > 1 else "test_queries.json")).read_text()):
            used, answer = [], ""
            # Never offer the write tools here: evaluating must not create records.
            tools = [t for t in ASSISTANT_TOOLS if not t.mutating]
            async for event in agent.stream_chat(
                redact_secrets(case["query"]), [], ToolContext(USER_ID), system=system_blocks(), tools=tools
            ):
                if event.type == "token":
                    answer += event.data["text"]
                elif event.type == "step" and event.data["status"] == "running":
                    used.append(event.data["tool"])
            problems = [f"did not call {t}" for t in case.get("must_call", []) if t not in used]
            problems += [f"called {t}" for t in case.get("must_not_call", []) if t in used]
            problems += [f"answer lacks /{p}/" for p in case.get("answer_matches", [])
                         if not re.search(p, answer, re.IGNORECASE)]
            problems += [f"answer contains /{p}/" for p in case.get("answer_excludes", [])
                         if re.search(p, answer, re.IGNORECASE)]
            failures += bool(problems)
            print(f"\n[{'FAIL' if problems else 'PASS'}] {case['kind']}: {case['query']}")
            print(f"  tools: {', '.join(used) or 'none'}")
            print("  " + " ".join(answer.split())[:500])
            for problem in problems:
                print(f"  ! {problem}")
    finally:
        set_vector_store(None)
        await postgres.disconnect()
    print(f"\n{failures} failing.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
