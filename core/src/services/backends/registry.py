"""LLM_PROVIDER -> backend. A new provider is one Backend subclass plus one line here."""
from __future__ import annotations

from src.config import Settings

from .anthropic_backend import AnthropicBackend
from .base import Backend
from .openai_backend import OpenAIBackend

BACKEND_REGISTRY: dict[str, type[Backend]] = {
    "anthropic": AnthropicBackend,
    "openai": OpenAIBackend,
}


def create_backend(settings: Settings) -> Backend:
    return BACKEND_REGISTRY[settings.llm_provider](settings)
