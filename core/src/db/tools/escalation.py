"""Hand a question the agent cannot answer to a person, by recording it."""
from __future__ import annotations

from pydantic import Field, field_validator
from sqlalchemy import select

from src.db.models import Escalation
from src.db.postgres import session, transaction
from src.services.pii import redact_secrets

from ._base import WriteInput


class EscalateInput(WriteInput):
    question: str = Field(min_length=1, max_length=1000)
    contact: str = Field("", max_length=200)

    @field_validator("question")
    @classmethod
    def _no_secrets(cls, v):
        return redact_secrets(v)

    @field_validator("contact")
    @classmethod
    def _real_contact(cls, v):
        # Saved chats have contacts removed, so an earlier one reads as a placeholder.
        if "removed]" in v:
            raise ValueError("that contact was removed from the saved chat; ask the user for it again")
        return v


async def escalate(user_id: str, filters: EscalateInput) -> list[dict]:
    async with transaction() as db:
        record = Escalation(user_id=user_id, question=filters.question, contact=filters.contact)
        db.add(record)
        await db.flush()
    return [{"recorded": True, "reference": str(record.id)[:8], "note": "Saved for the team to review."}]


async def list_escalations() -> list[dict]:
    query = (
        select(Escalation.id, Escalation.question, Escalation.contact, Escalation.created_at)
        .order_by(Escalation.created_at.desc()).limit(100)
    )
    async with session() as db:
        return [dict(r) for r in (await db.execute(query)).mappings()]
