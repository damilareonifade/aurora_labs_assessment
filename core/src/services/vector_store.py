"""The knowledge base on pgvector: chunk, embed, store, and hybrid search."""
from __future__ import annotations

from uuid import UUID

from pgvector.sqlalchemy import Vector
from sqlalchemy import bindparam, delete, func, select, text

from src.config import Settings
from src.db.models import Chunk, Document
from src.db.postgres import session, transaction
from src.services.cache import RetrievalCache
from src.services.embeddings import Embeddings
from src.services.pii import redact_secrets

_RRF_K = 60  # reciprocal rank fusion constant


def split_text(text: str, size: int, overlap: int) -> list[str]:
    """Chunks of at most `size` characters, broken at a paragraph, line or space where possible."""
    text = text.strip()
    chunks: list[str] = []
    start = 0
    while start < len(text):
        end = min(start + size, len(text))
        if end < len(text):
            for separator in ("\n\n", "\n", ". ", " "):
                cut = text.rfind(separator, start + size // 2, end)
                if cut != -1:
                    end = cut + len(separator)
                    break
        if piece := text[start:end].strip():
            chunks.append(piece)
        if end >= len(text):
            break
        start = max(end - overlap, start + 1)
    return chunks


# Raw SQL on purpose: two rankings merged by reciprocal rank fusion, meaning (vector distance)
# and keywords (ts_rank). Ranks are fused because the two scores are on different scales.
_SEARCH = text("""
    WITH semantic AS (
        SELECT id, row_number() OVER (ORDER BY embedding <=> CAST(:vector AS vector)) AS rank
        FROM chunks WHERE embedding_model = :model
        ORDER BY embedding <=> CAST(:vector AS vector) LIMIT :candidates
    ),
    q AS (SELECT replace(plainto_tsquery('english', :query)::text, '&', '|')::tsquery AS query),
    keyword AS (
        SELECT c.id, ts_rank(c.tsv, q.query) AS score,
               row_number() OVER (ORDER BY ts_rank(c.tsv, q.query) DESC, c.id) AS rank
        FROM chunks c, q
        WHERE :hybrid AND c.embedding_model = :model AND c.tsv @@ q.query
        ORDER BY rank LIMIT :candidates
    ),
    fused AS (
        SELECT id,
               coalesce(1.0 / (:k + s.rank), 0) + coalesce(1.0 / (:k + k.rank), 0) AS score,
               s.rank AS vector_rank, k.rank AS keyword_rank, k.score AS keyword_score
        FROM semantic s FULL JOIN keyword k USING (id)
    )
    SELECT c.content, d.title, d.source, fused.score::float8 AS score,
           vector_rank, keyword_rank, keyword_score
    FROM fused
    JOIN chunks c ON c.id = fused.id JOIN documents d ON d.id = c.document_id
    ORDER BY fused.score DESC, c.id LIMIT :top_k
""").bindparams(bindparam("vector", type_=Vector()))


class VectorStore:
    def __init__(self, settings: Settings, embeddings: Embeddings) -> None:
        self._settings = settings
        self._embeddings = embeddings
        self._cache = RetrievalCache(settings.retrieval_cache_ttl_seconds)

    async def _embed(self, texts: list[str], input_type) -> list[list[float]]:
        vectors = await self._embeddings.embed(texts, input_type)
        expected = self._settings.embedding_dimension
        if vectors and len(vectors[0]) != expected:
            raise ValueError(
                f"The embedding model returns {len(vectors[0])} dimensions; EMBEDDING_DIMENSION is {expected}."
            )
        return vectors

    async def ingest(self, user_id: str, title: str, source: str, text: str) -> dict:
        chunks = split_text(redact_secrets(text), self._settings.chunk_size, self._settings.chunk_overlap)
        if not chunks:
            raise ValueError("The document contains no text.")
        vectors = await self._embed(chunks, "document")
        model = self._settings.embedding_model
        async with transaction() as db:
            document = Document(title=title, source=source, created_by=user_id)
            db.add(document)
            await db.flush()
            document_id = document.id
            db.add_all(
                Chunk(document_id=document_id, content=c, embedding=v, embedding_model=model)
                for c, v in zip(chunks, vectors, strict=True)
            )
        self._cache.clear()
        return {"document_id": str(document_id), "title": title, "chunks": len(chunks)}

    async def search(self, query: str) -> list[dict]:
        query = redact_secrets(query)
        if (cached := self._cache.get(query)) is not None:
            return cached
        [vector] = await self._embed([query], "query")
        top_k = self._settings.retrieval_top_k
        async with session() as db:
            rows = (await db.execute(_SEARCH, {
                "vector": vector, "model": self._settings.embedding_model, "query": query,
                "candidates": top_k * 4, "hybrid": self._settings.enable_hybrid_search,
                "k": _RRF_K, "top_k": top_k,
            })).mappings().all()
        results = [dict(r) for r in rows]
        self._cache.put(query, results)
        return results

    async def list_documents(self) -> list[dict]:
        query = (
            select(Document.id, Document.title, Document.source, Document.created_at,
                   func.count(Chunk.id).label("chunks"))
            .outerjoin(Chunk, Chunk.document_id == Document.id)
            .group_by(Document.id).order_by(Document.created_at.desc()).limit(200)
        )
        async with session() as db:
            return [dict(r) for r in (await db.execute(query)).mappings()]

    async def delete_document(self, document_id: UUID) -> bool:
        async with transaction() as db:
            deleted = await db.scalar(delete(Document).where(Document.id == document_id).returning(Document.id))
        self._cache.clear()
        return deleted is not None


_store: VectorStore | None = None


def set_vector_store(store: VectorStore | None) -> None:
    global _store
    _store = store


def get_vector_store() -> VectorStore | None:
    return _store
