"""Chat threads and messages. A thread is visible only to the user who owns it."""
from __future__ import annotations

from uuid import UUID

from sqlalchemy import delete, exists, func, select, update

from src.db.models import Message, Thread
from src.db.postgres import session, transaction


async def create_thread(user_id: str, title: str) -> UUID:
    async with transaction() as db:
        thread = Thread(user_id=user_id, title=title)
        db.add(thread)
        await db.flush()
        return thread.id


async def owns_thread(thread_id: UUID, user_id: str) -> bool:
    async with session() as db:
        return await db.scalar(select(exists().where(Thread.id == thread_id, Thread.user_id == user_id)))


async def list_threads(user_id: str, limit: int = 50) -> list[dict]:
    query = (
        select(Thread.id, Thread.title, Thread.updated_at)
        .where(Thread.user_id == user_id).order_by(Thread.updated_at.desc()).limit(limit)
    )
    async with session() as db:
        return [dict(r) for r in (await db.execute(query)).mappings()]


async def delete_thread(thread_id: UUID, user_id: str) -> bool:
    query = delete(Thread).where(Thread.id == thread_id, Thread.user_id == user_id).returning(Thread.id)
    async with transaction() as db:
        return await db.scalar(query) is not None


async def add_message(thread_id: UUID, role: str, content: str) -> None:
    async with transaction() as db:
        db.add(Message(thread_id=thread_id, role=role, content=content))
        await db.execute(update(Thread).where(Thread.id == thread_id).values(updated_at=func.now()))


async def get_messages(thread_id: UUID, limit: int = 200) -> list[dict]:
    """The newest `limit` messages, oldest first. Callers check ownership first."""
    query = (
        select(Message.role, Message.content, Message.created_at)
        .where(Message.thread_id == thread_id).order_by(Message.id.desc()).limit(limit)
    )
    async with session() as db:
        rows = (await db.execute(query)).mappings().all()
    return [dict(r) for r in reversed(rows)]
