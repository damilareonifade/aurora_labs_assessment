"""First tables.

Databases made before Alembic already have some or all of these, holding real data. Each
table is therefore created only if it is missing, and existing ones are left as they are.

Revision ID: 0001
Revises:
"""
from alembic import context, op
import sqlalchemy as sa
from pgvector.sqlalchemy import Vector
from sqlalchemy.dialects.postgresql import TSVECTOR

from src.config import get_settings

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None

_TIME = sa.DateTime(timezone=True)


def _uuid_key():
    return sa.Column("id", sa.Uuid, primary_key=True, server_default=sa.text("gen_random_uuid()"))


def _serial_key():
    return sa.Column("id", sa.BigInteger, sa.Identity(always=True), primary_key=True)


def _text(name, nullable=False, default=None):
    return sa.Column(name, sa.Text, nullable=nullable, server_default=sa.text(default) if default else None)


def _time(name):
    return sa.Column(name, _TIME, nullable=False, server_default=sa.text("now()"))


def upgrade() -> None:
    op.execute("CREATE EXTENSION IF NOT EXISTS vector")
    existing = set(sa.inspect(op.get_bind()).get_table_names())
    dimension = context.config.attributes.get("embedding_dimension") or get_settings().embedding_dimension

    def create(name, *columns, indexes=()):
        if name in existing:
            return
        op.create_table(name, *columns)
        for index_name, on, options in indexes:
            op.create_index(index_name, name, on, **options)

    create("threads", _uuid_key(), _text("user_id"), _text("title"), _time("created_at"), _time("updated_at"),
           indexes=[("threads_owner", ["user_id", sa.text("updated_at DESC")], {})])
    create("messages", _serial_key(),
           sa.Column("thread_id", sa.Uuid, sa.ForeignKey("threads.id", ondelete="CASCADE"), nullable=False),
           _text("role"), _text("content"), _time("created_at"),
           sa.CheckConstraint("role IN ('user', 'assistant')", name="messages_role_check"),
           indexes=[("messages_thread", ["thread_id", "id"], {})])
    create("tasks", _uuid_key(), _text("title"), _text("description", default="''"),
           _text("status", default="'open'"), _text("priority", default="'medium'"),
           _text("assignee_id", nullable=True), sa.Column("due_date", sa.Date), _text("created_by"), _time("created_at"),
           sa.CheckConstraint("status IN ('open', 'in_progress', 'done')", name="tasks_status_check"),
           sa.CheckConstraint("priority IN ('low', 'medium', 'high')", name="tasks_priority_check"),
           indexes=[("tasks_created", [sa.text("created_at DESC")], {})])
    create("escalations", _uuid_key(), _text("user_id"), _text("question"), _text("contact", default="''"),
           _time("created_at"))
    create("developments", sa.Column("name", sa.Text, primary_key=True), _text("street"), _text("completion"),
           _text("features", default="''"))
    create("homes", _serial_key(),
           sa.Column("development", sa.Text, sa.ForeignKey("developments.name", ondelete="CASCADE"), nullable=False),
           _text("unit", nullable=True), sa.Column("floor", sa.Integer), _text("position", nullable=True),
           _text("home_type"), sa.Column("bedrooms", sa.Integer), sa.Column("size_sqm", sa.Integer),
           sa.Column("price_ngn", sa.BigInteger), _text("status"),
           sa.Column("quantity", sa.Integer, nullable=False, server_default=sa.text("1")),
           sa.UniqueConstraint("development", "unit", name="homes_development_unit_key"),
           sa.CheckConstraint("price_ngn > 0", name="homes_price_ngn_check"),
           sa.CheckConstraint("status IN ('available', 'reserved', 'sold')", name="homes_status_check"),
           sa.CheckConstraint("quantity > 0", name="homes_quantity_check"))
    create("documents", _uuid_key(), _text("title"), _text("source"), _text("created_by"), _time("created_at"),
           indexes=[("documents_created", [sa.text("created_at DESC")], {})])
    create("chunks", _serial_key(),
           sa.Column("document_id", sa.Uuid, sa.ForeignKey("documents.id", ondelete="CASCADE"), nullable=False),
           _text("content"), sa.Column("embedding", Vector(dimension), nullable=False), _text("embedding_model"),
           sa.Column("tsv", TSVECTOR, sa.Computed("to_tsvector('english', content)", persisted=True)),
           indexes=[
               ("chunks_model", ["embedding_model"], {}),
               ("chunks_document", ["document_id"], {}),
               ("chunks_tsv", ["tsv"], {"postgresql_using": "gin"}),
               ("chunks_embedding", ["embedding"], {
                   "postgresql_using": "hnsw", "postgresql_ops": {"embedding": "vector_cosine_ops"}}),
           ])


def downgrade() -> None:
    for name in ("chunks", "documents", "homes", "developments", "escalations", "tasks", "messages", "threads"):
        op.drop_table(name)
