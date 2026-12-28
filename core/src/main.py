"""
FastAPI entry point.

Startup order matters:
  1. Postgres      - engine + migrations
  2. VectorStore   - needs Postgres and the embedding provider
  3. AgentService  - needs the LLM backend
A missing model key disables that feature (503) instead of stopping the app.
"""
from __future__ import annotations

import logging
import time
from collections import defaultdict
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy import text

from src.config import get_settings
from src.db import postgres
from src.routers import chat, ingest
from src.services.agent import AgentService
from src.services.backends import create_backend
from src.services.embeddings import create_embeddings
from src.services.vector_store import VectorStore, set_vector_store

logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)-7s | %(name)s | %(message)s")
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = get_settings()
    await postgres.connect(settings.database_url, settings.embedding_dimension)

    try:
        set_vector_store(VectorStore(settings, create_embeddings(settings)))
    except Exception as exc:
        logger.error("Knowledge base disabled: %s", exc)

    try:
        chat.set_agent_service(AgentService(create_backend(settings)))
    except Exception as exc:
        logger.error("Agent disabled: %s", exc)

    logger.info(
        "Ready | llm=%s embeddings=%s/%s",
        settings.llm_provider, settings.embedding_provider, settings.embedding_model,
    )
    yield
    chat.set_agent_service(None)
    set_vector_store(None)
    await postgres.disconnect()


app = FastAPI(title="Aurora Labs Agent", version="0.1.0", lifespan=lifespan)
# No authentication, so keep this on 127.0.0.1. No CORS middleware on purpose: browsers reach
# this API through the web app's server.

_hits: dict[str, list[float]] = defaultdict(list)


@app.middleware("http")
async def guard(request: Request, call_next):
    settings = get_settings()
    # The socket address only: X-Forwarded-For is chosen by the caller.
    ip = request.client.host if request.client else "unknown"
    now = time.time()
    hits = [t for t in _hits[ip] if now - t < settings.rate_limit_window_seconds]
    if len(hits) >= settings.rate_limit_requests:
        return JSONResponse({"detail": "Rate limit exceeded."}, status_code=429)
    hits.append(now)
    _hits[ip] = hits
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    return response


@app.exception_handler(RequestValidationError)
async def invalid_request(request: Request, exc: RequestValidationError):
    # Leave out the received input: FastAPI's default echoes it and crashes on binary uploads.
    detail = [{key: error[key] for key in ("type", "loc", "msg")} for error in exc.errors()]
    if request.headers.get("content-type", "").startswith("multipart/") and request.url.path.endswith("/ingest/text"):
        detail = "This endpoint takes JSON {title, text}. Send files to /api/v1/ingest/file."
    return JSONResponse({"detail": detail}, status_code=422)


app.include_router(chat.router, prefix="/api/v1")
app.include_router(ingest.router, prefix="/api/v1")


@app.get("/health", tags=["Health"])
async def health():
    try:
        async with postgres.session() as db:
            await db.execute(text("SELECT 1"))
        database = True
    except Exception:
        database = False
    return JSONResponse(
        {"status": "ok" if database else "degraded", "database": database},
        status_code=200 if database else 503,
    )
