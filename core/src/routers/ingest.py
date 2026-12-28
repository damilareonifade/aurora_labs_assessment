"""Knowledge-base ingestion and document management."""
from __future__ import annotations

import logging
from pathlib import Path
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, UploadFile
from starlette.concurrency import run_in_threadpool

from src.config import USER_ID, get_settings
from src.models import IngestTextRequest, SearchRequest
from src.security import RateLimiter
from src.services.extract import extract_text
from src.services.vector_store import VectorStore, get_vector_store

logger = logging.getLogger(__name__)
router = APIRouter(tags=["Knowledge base"])

_limiter = RateLimiter(get_settings().ingest_rate_limit)
_search_limiter = RateLimiter(get_settings().chat_rate_limit)
_EXTENSIONS = {".txt", ".md", ".csv", ".json", ".pdf"}
_MAX_TEXT_CHARS = 500_000


def _store() -> VectorStore:
    store = get_vector_store()
    if store is None:
        raise HTTPException(503, "The knowledge base is not configured. Check the embedding settings.")
    return store


async def _ingest(store: VectorStore, title: str, source: str, text: str) -> dict:
    if len(text) > _MAX_TEXT_CHARS:
        raise HTTPException(413, f"Document is over {_MAX_TEXT_CHARS:,} characters. Split it.")
    try:
        return await store.ingest(USER_ID, title, source, text.replace("\x00", ""))
    except ValueError as exc:
        raise HTTPException(422, str(exc))
    except Exception:
        logger.exception("ingest failed for %r", title)
        raise HTTPException(502, "Could not embed or store the document.")


@router.post("/ingest/text", status_code=201, dependencies=[Depends(_limiter)])
async def ingest_text(body: IngestTextRequest, store=Depends(_store)):
    return await _ingest(store, body.title, "text", body.text)


@router.post("/ingest/file", status_code=201, dependencies=[Depends(_limiter)])
async def ingest_file(file: UploadFile, store=Depends(_store)):
    name = Path(file.filename or "").name
    extension = Path(name).suffix.lower()
    if extension not in _EXTENSIONS:
        raise HTTPException(415, f"Supported file types: {', '.join(sorted(_EXTENSIONS))}.")
    limit = get_settings().max_upload_size_mb * 1024 * 1024
    data = await file.read(limit + 1)
    if len(data) > limit:
        raise HTTPException(413, f"File is over {get_settings().max_upload_size_mb} MB.")
    try:
        text = await run_in_threadpool(extract_text, extension, data)
    except Exception:
        raise HTTPException(422, "Could not read text from this file.")
    return await _ingest(store, name[:200], name[:200], text)


@router.post("/search", dependencies=[Depends(_search_limiter)])
async def search(body: SearchRequest, store=Depends(_store)):
    """The passages the assistant would read for this query, best first, with their ranks."""
    try:
        return await store.search(body.query)
    except Exception:
        logger.exception("search failed")
        raise HTTPException(502, "Could not search the knowledge base.")


@router.get("/documents")
async def list_documents(store=Depends(_store)):
    return await store.list_documents()


@router.delete("/documents/{document_id}", status_code=204)
async def delete_document(document_id: UUID, store=Depends(_store)):
    if not await store.delete_document(document_id):
        raise HTTPException(404, "Document not found.")
