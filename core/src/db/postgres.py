"""The SQLAlchemy engine and sessions. Migrations run on connect."""
from __future__ import annotations

from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

import asyncpg
from alembic import command
from alembic.config import Config
from sqlalchemy import make_url, text
from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine

_MIGRATIONS = Path(__file__).resolve().parents[2] / "migrations"
_engine: AsyncEngine | None = None
_sessions: async_sessionmaker[AsyncSession] | None = None


async def _ensure_database(url: str) -> None:
    """Create the database named in the URL if it is not there yet."""
    parts = urlsplit(url)
    name = parts.path.lstrip("/")
    conn = await asyncpg.connect(urlunsplit(parts._replace(path="/postgres")))
    try:
        if not await conn.fetchval("SELECT 1 FROM pg_database WHERE datname = $1", name):
            await conn.execute('CREATE DATABASE "{}"'.format(name.replace('"', '""')))
    finally:
        await conn.close()


def sqlalchemy_url(url: str):
    return make_url(url).set(drivername="postgresql+asyncpg")


def _upgrade(connection, embedding_dimension: int) -> None:
    config = Config()
    config.set_main_option("script_location", str(_MIGRATIONS))
    config.attributes.update(connection=connection, embedding_dimension=embedding_dimension)
    command.upgrade(config, "head")


async def connect(database_url: str, embedding_dimension: int) -> None:
    global _engine, _sessions
    await _ensure_database(database_url)
    engine = create_async_engine(
        sqlalchemy_url(database_url), pool_size=10, max_overflow=0, pool_pre_ping=True,
        connect_args={"command_timeout": 30},
        hide_parameters=True,  # keeps what people typed out of error logs
    )
    try:
        async with engine.begin() as conn:
            # Several workers may start at once; only one migrates at a time.
            await conn.execute(text("SELECT pg_advisory_xact_lock(hashtext('aurora-schema'))"))
            await conn.run_sync(_upgrade, embedding_dimension)
            existing = await conn.scalar(text(
                "SELECT atttypmod FROM pg_attribute "
                "WHERE attrelid = 'chunks'::regclass AND attname = 'embedding'"
            ))
        if existing != embedding_dimension:
            raise RuntimeError(
                f"EMBEDDING_DIMENSION={embedding_dimension} but the database holds vector({existing}). "
                "Restore the old value, or drop the chunks and documents tables and ingest again."
            )
    except BaseException:
        await engine.dispose()
        raise
    _engine, _sessions = engine, async_sessionmaker(engine, expire_on_commit=False)


async def disconnect() -> None:
    global _engine, _sessions
    if _engine is not None:
        await _engine.dispose()
        _engine = _sessions = None


def session() -> AsyncSession:
    """`async with session() as db:` for reads. Use transaction() to write."""
    if _sessions is None:
        raise RuntimeError("Database is not connected.")
    return _sessions()


def transaction():
    """`async with transaction() as db:` commits on success, rolls back on an error."""
    if _sessions is None:
        raise RuntimeError("Database is not connected.")
    return _sessions.begin()
