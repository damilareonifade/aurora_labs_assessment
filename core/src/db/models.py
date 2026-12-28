"""
The tables. Change one here, then `make migration m="what changed"` and read the file it
writes. The database is only ever changed by migrations in core/migrations/.
"""
from __future__ import annotations

from datetime import datetime
from uuid import UUID

from pgvector.sqlalchemy import Vector
from sqlalchemy import (
    BigInteger, CheckConstraint, Computed, DateTime, ForeignKey, Identity, Index,
    Integer, Text, UniqueConstraint, func, text,
)
from sqlalchemy.dialects.postgresql import TSVECTOR
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

from src.config import get_settings


class Base(DeclarativeBase):
    type_annotation_map = {str: Text, int: Integer, datetime: DateTime(timezone=True)}


def _uuid_key() -> Mapped[UUID]:
    return mapped_column(primary_key=True, server_default=func.gen_random_uuid())


def _serial_key() -> Mapped[int]:
    return mapped_column(BigInteger, Identity(always=True), primary_key=True)


def _now() -> Mapped[datetime]:
    return mapped_column(server_default=func.now())


class Thread(Base):
    __tablename__ = "threads"
    id: Mapped[UUID] = _uuid_key()
    user_id: Mapped[str]
    title: Mapped[str]
    created_at: Mapped[datetime] = _now()
    updated_at: Mapped[datetime] = _now()
    __table_args__ = (Index("threads_owner", "user_id", text("updated_at DESC")),)


class Message(Base):
    __tablename__ = "messages"
    id: Mapped[int] = _serial_key()
    thread_id: Mapped[UUID] = mapped_column(ForeignKey("threads.id", ondelete="CASCADE"))
    role: Mapped[str]
    content: Mapped[str]
    created_at: Mapped[datetime] = _now()
    __table_args__ = (
        CheckConstraint("role IN ('user', 'assistant')", name="messages_role_check"),
        Index("messages_thread", "thread_id", "id"),
    )


class Escalation(Base):
    """A question the agent could not answer and the user asked to pass on."""

    __tablename__ = "escalations"
    id: Mapped[UUID] = _uuid_key()
    user_id: Mapped[str]
    question: Mapped[str]
    contact: Mapped[str] = mapped_column(server_default=text("''"))
    created_at: Mapped[datetime] = _now()


class Development(Base):
    """Property data, loaded from core/data/*.csv. The live source for prices and availability."""

    __tablename__ = "developments"
    name: Mapped[str] = mapped_column(primary_key=True)
    street: Mapped[str]
    completion: Mapped[str]
    features: Mapped[str] = mapped_column(server_default=text("''"))


class Home(Base):
    """One home (unit set, quantity 1) or a group of identical homes (no unit)."""

    __tablename__ = "homes"
    id: Mapped[int] = _serial_key()
    development: Mapped[str] = mapped_column(ForeignKey("developments.name", ondelete="CASCADE"))
    unit: Mapped[str | None]
    floor: Mapped[int | None]
    position: Mapped[str | None]
    home_type: Mapped[str]
    bedrooms: Mapped[int | None]
    size_sqm: Mapped[int | None]
    price_ngn: Mapped[int | None] = mapped_column(BigInteger)
    status: Mapped[str]
    quantity: Mapped[int] = mapped_column(server_default=text("1"))
    __table_args__ = (
        UniqueConstraint("development", "unit", name="homes_development_unit_key"),
        CheckConstraint("price_ngn > 0", name="homes_price_ngn_check"),
        CheckConstraint("status IN ('available', 'reserved', 'sold')", name="homes_status_check"),
        CheckConstraint("quantity > 0", name="homes_quantity_check"),
    )


class Document(Base):
    __tablename__ = "documents"
    id: Mapped[UUID] = _uuid_key()
    title: Mapped[str]
    source: Mapped[str]
    created_by: Mapped[str]
    created_at: Mapped[datetime] = _now()
    __table_args__ = (Index("documents_created", text("created_at DESC")),)


class Chunk(Base):
    __tablename__ = "chunks"
    id: Mapped[int] = _serial_key()
    document_id: Mapped[UUID] = mapped_column(ForeignKey("documents.id", ondelete="CASCADE"))
    content: Mapped[str]
    embedding = mapped_column(Vector(get_settings().embedding_dimension), nullable=False)
    # Vectors from different models are not comparable; search only matches its own.
    embedding_model: Mapped[str]
    tsv = mapped_column(TSVECTOR, Computed("to_tsvector('english', content)", persisted=True))
    __table_args__ = (
        Index("chunks_model", "embedding_model"),
        Index("chunks_document", "document_id"),
        Index("chunks_tsv", "tsv", postgresql_using="gin"),
        Index("chunks_embedding", "embedding", postgresql_using="hnsw",
              postgresql_ops={"embedding": "vector_cosine_ops"}),
    )
