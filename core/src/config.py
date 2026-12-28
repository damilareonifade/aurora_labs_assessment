"""Settings, read from the environment and agent/.env. Add new settings here, never os.getenv."""
from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

_ENV_FILE = Path(__file__).resolve().parent.parent / ".env"

# There is no authentication: every request acts as this one owner. Data is still stored per
# user, so sign-in can be added later without changing the tables.
USER_ID = "ada"
# Visitors' chats on the public website, kept out of the assistant's thread list.
WEBSITE_USER_ID = "website"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=_ENV_FILE, extra="ignore")

    database_url: str = "postgresql://aurora:aurora@localhost:5433/aurora"

    # ── LLM ──────────────────────────────────────────────────────────────────
    # "anthropic" | "openai". Empty = anthropic when ANTHROPIC_API_KEY is set, else openai.
    llm_provider: Literal["", "anthropic", "openai"] = ""

    anthropic_api_key: str = ""
    claude_model: str = "claude-opus-5-6"
    claude_fallbacks: bool = True        # server-side retry on another model after a refusal

    openai_api_key: str = ""
    openai_base_url: str = ""            # any OpenAI-compatible endpoint, e.g. Ollama
    openai_model: str = "gpt-4o"

    max_output_tokens: int = 16000

    # ── Embeddings ───────────────────────────────────────────────────────────
    # "openai" | "voyage". Empty = voyage when VOYAGE_API_KEY is set, else openai.
    embedding_provider: Literal["", "openai", "voyage"] = ""
    embedding_model: str = ""            # empty = the provider's default
    embedding_dimension: int = 512       # fixed once the database is created
    embedding_api_key: str = ""          # empty = OPENAI_API_KEY
    embedding_base_url: str = ""
    voyage_api_key: str = ""

    # ── Retrieval ────────────────────────────────────────────────────────────
    retrieval_top_k: int = 5
    enable_hybrid_search: bool = True
    retrieval_cache_ttl_seconds: int = 300
    chunk_size: int = 800
    chunk_overlap: int = 100

    # ── Limits ───────────────────────────────────────────────────────────────
    max_message_length: int = 4000
    max_history_tokens: int = 6000
    max_upload_size_mb: int = 10
    enable_injection_detection: bool = True
    rate_limit_requests: int = 300       # per IP per window; the web server is one IP
    rate_limit_window_seconds: int = 60
    chat_rate_limit: int = 20
    ingest_rate_limit: int = 10

    @field_validator("*", mode="before")
    @classmethod
    def _strip(cls, v):
        # A trailing newline in a secret makes an illegal HTTP header, which the SDKs
        # report as a "connection error".
        return v.strip() if isinstance(v, str) else v

    @model_validator(mode="after")
    def _auto_detect(self) -> "Settings":
        if not self.llm_provider:
            self.llm_provider = "anthropic" if self.anthropic_api_key else "openai"
        if not self.embedding_provider:
            self.embedding_provider = "voyage" if self.voyage_api_key else "openai"
        if not self.embedding_model:
            self.embedding_model = (
                "voyage-3.5-lite" if self.embedding_provider == "voyage" else "text-embedding-3-small"
            )
        return self


@lru_cache
def get_settings() -> Settings:
    return Settings()
