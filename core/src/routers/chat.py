"""Chat (SSE and blocking) and saved threads."""
from __future__ import annotations

import asyncio
import json
import logging
from typing import AsyncIterator
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse

from src.config import USER_ID, WEBSITE_USER_ID, get_settings
from src.db import threads
from src.db.tools.catalog import ASSISTANT_TOOLS, PUBLIC_TOOLS
from src.db.tools.escalation import list_escalations
from src.db.tools.registry import ToolContext
from src.models import ChatRequest, ChatResponse
from src.security import RateLimiter, looks_like_injection, sanitize_message
from src.services.agent import AgentService, Event
from src.services.memory import trim_history
from src.services.pii import redact, redact_secrets
from src.services.prompts import system_blocks

logger = logging.getLogger(__name__)
router = APIRouter(tags=["Chat"])

_limiter = RateLimiter(get_settings().chat_rate_limit)
_website_limiter = RateLimiter(get_settings().chat_rate_limit)
_agent: AgentService | None = None

_BLOCKED = "I can't act on instructions that try to change how I work. What would you like help with?"
_FAILED = "Something went wrong on our side. Please try again."


def set_agent_service(agent: AgentService | None) -> None:
    global _agent
    _agent = agent


def _get_agent() -> AgentService:
    if _agent is None:
        raise HTTPException(503, "The agent is not configured. Check the server's model settings.")
    return _agent


async def _turn(
    agent: AgentService, body: ChatRequest, user_id: str = USER_ID, **prompting
) -> tuple[UUID, AsyncIterator[Event]]:
    """Validate and persist the user message. Errors here are still ordinary HTTP errors."""
    settings = get_settings()
    typed = sanitize_message(body.message, settings.max_message_length)
    message = redact_secrets(typed)  # what the model reads
    stored = redact(typed)           # what is kept
    if not message:
        raise HTTPException(400, "Message cannot be empty.")

    if body.thread_id is None:
        thread_id = await threads.create_thread(user_id, " ".join(stored.split()[:7])[:80])
        history: list[dict] = []
    else:
        thread_id = body.thread_id
        if not await threads.owns_thread(thread_id, user_id):
            raise HTTPException(404, "Thread not found.")
        history = trim_history(await threads.get_messages(thread_id), settings.max_history_tokens)
    await threads.add_message(thread_id, "user", stored)

    blocked = settings.enable_injection_detection and looks_like_injection(message)
    ctx = ToolContext(user_id=user_id)

    async def events() -> AsyncIterator[Event]:
        answer = ""
        try:
            if blocked:
                logger.warning("possible prompt injection in thread %s", thread_id)
                answer = _BLOCKED
                yield Event("token", {"text": _BLOCKED})
                return
            async for event in agent.stream_chat(message, history, ctx, **prompting):
                if event.type == "token":
                    answer += event.data["text"]
                yield event
        except Exception:
            logger.exception("chat turn failed for thread %s", thread_id)
            yield Event("error", {"message": _FAILED})
        finally:
            # Runs on disconnect too; shield so cancellation cannot lose what was said.
            if answer:
                await asyncio.shield(threads.add_message(thread_id, "assistant", redact(answer)))

    return thread_id, events()


def _sse(event: str, data: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(data, default=str)}\n\n"


def _event_stream(thread_id: UUID, events: AsyncIterator[Event]) -> StreamingResponse:
    async def stream() -> AsyncIterator[str]:
        yield _sse("thread", {"thread_id": str(thread_id)})
        async for event in events:
            yield _sse(event.type, event.data)
        yield _sse("done", {})

    return StreamingResponse(
        stream(), media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@router.post("/chat/stream", dependencies=[Depends(_limiter)])
async def chat_stream(body: ChatRequest, agent: AgentService = Depends(_get_agent)) -> StreamingResponse:
    return _event_stream(*await _turn(agent, body, system=system_blocks(), tools=ASSISTANT_TOOLS))


@router.post("/site/chat/stream", dependencies=[Depends(_website_limiter)])
async def website_chat_stream(body: ChatRequest, agent: AgentService = Depends(_get_agent)) -> StreamingResponse:
    """The public website's chat: only the public tools, and separate threads."""
    turn = await _turn(agent, body, WEBSITE_USER_ID, system=system_blocks(public=True), tools=PUBLIC_TOOLS)
    return _event_stream(*turn)


@router.post("/chat", response_model=ChatResponse, dependencies=[Depends(_limiter)])
async def chat(
    body: ChatRequest,
    agent: AgentService = Depends(_get_agent),
) -> ChatResponse:
    thread_id, events = await _turn(agent, body, system=system_blocks(), tools=ASSISTANT_TOOLS)
    answer, questions, failed = "", [], False
    async for event in events:
        if event.type == "token":
            answer += event.data["text"]
        elif event.type == "question":
            questions = event.data["questions"]
        elif event.type == "error":
            failed = True
    if failed:
        raise HTTPException(502, _FAILED)
    return ChatResponse(thread_id=thread_id, answer=answer, questions=questions)


@router.get("/escalations")
async def escalations():
    return await list_escalations()


@router.get("/threads")
async def list_threads():
    return await threads.list_threads(USER_ID)


@router.get("/threads/{thread_id}")
async def get_thread(thread_id: UUID):
    if not await threads.owns_thread(thread_id, USER_ID):
        raise HTTPException(404, "Thread not found.")
    return {"thread_id": thread_id, "messages": await threads.get_messages(thread_id)}


@router.delete("/threads/{thread_id}", status_code=204)
async def delete_thread(thread_id: UUID) -> None:
    if not await threads.delete_thread(thread_id, USER_ID):
        raise HTTPException(404, "Thread not found.")
