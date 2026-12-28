"""The knowledge-base handler: retrieval over the uploaded documents."""
from __future__ import annotations

import logging

from pydantic import BaseModel, Field
from src.services.pii import redact

logger = logging.getLogger(__name__)


class KnowledgeSearchInput(BaseModel):
    query: str = Field(min_length=1, max_length=500)


async def search_knowledge_base(filters: KnowledgeSearchInput) -> list[dict]:
    from src.services.vector_store import get_vector_store

    store = get_vector_store()
    if store is None:
        return [{"error": "The knowledge base is not available."}]
    try:
        results = await store.search(filters.query)
    except Exception:
        logger.exception("knowledge search failed for query=%r", redact(filters.query))
        return [{"error": "Knowledge base search failed. Say so; do not answer from memory."}]
    # Best match first. The scores are for the /search endpoint, not for the model.
    results = [{k: r[k] for k in ("content", "title", "source")} for r in results]
    return results or [{"content": "Nothing relevant was found in the knowledge base."}]
