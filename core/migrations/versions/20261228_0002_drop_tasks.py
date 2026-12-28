"""Drop the tasks table: the task tools were removed.

Revision ID: 0002
Revises: 0001
"""
from alembic import op
import sqlalchemy as sa

revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.drop_table("tasks")


def downgrade() -> None:
    def text(name, default=None, nullable=False):
        return sa.Column(name, sa.Text, nullable=nullable, server_default=sa.text(default) if default else None)

    op.create_table(
        "tasks",
        sa.Column("id", sa.Uuid, primary_key=True, server_default=sa.text("gen_random_uuid()")),
        text("title"), text("description", "''"), text("status", "'open'"), text("priority", "'medium'"),
        text("assignee_id", nullable=True), sa.Column("due_date", sa.Date), text("created_by"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("now()")),
        sa.CheckConstraint("status IN ('open', 'in_progress', 'done')", name="tasks_status_check"),
        sa.CheckConstraint("priority IN ('low', 'medium', 'high')", name="tasks_priority_check"),
    )
    op.create_index("tasks_created", "tasks", [sa.text("created_at DESC")])
