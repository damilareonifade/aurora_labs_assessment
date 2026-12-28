"""Runs migrations: on app start (given a connection) or from the alembic command line."""
from __future__ import annotations

import asyncio

from alembic import context
from sqlalchemy.ext.asyncio import create_async_engine

from src.config import get_settings
from src.db.models import Base
from src.db.postgres import sqlalchemy_url


def run(connection) -> None:
    context.configure(connection=connection, target_metadata=Base.metadata, compare_type=True)
    with context.begin_transaction():
        context.run_migrations()


async def from_command_line() -> None:
    engine = create_async_engine(sqlalchemy_url(get_settings().database_url))
    async with engine.connect() as conn:
        await conn.run_sync(run)
        await conn.commit()
    await engine.dispose()


if (connection := context.config.attributes.get("connection")) is not None:
    run(connection)
else:
    asyncio.run(from_command_line())
