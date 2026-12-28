"""Embedding providers, switched by EMBEDDING_PROVIDER."""
from __future__ import annotations

from typing import Literal, Protocol

import httpx
from openai import AsyncOpenAI

from src.config import Settings

InputType = Literal["document", "query"]
_BATCH = 100


class Embeddings(Protocol):
    async def embed(self, texts: list[str], input_type: InputType) -> list[list[float]]: ...


class OpenAIEmbeddings:
    """OpenAI, or any OpenAI-compatible endpoint via EMBEDDING_BASE_URL."""

    def __init__(self, settings: Settings) -> None:
        key = settings.embedding_api_key or settings.openai_api_key
        if not key and not settings.embedding_base_url:
            raise RuntimeError("OPENAI_API_KEY (or EMBEDDING_API_KEY) is required for embeddings.")
        self._client = AsyncOpenAI(api_key=key or "local", base_url=settings.embedding_base_url or None)
        self._model = settings.embedding_model
        # Only the text-embedding-3 family can shorten its vectors.
        self._extra = (
            {"dimensions": settings.embedding_dimension} if "text-embedding-3" in self._model else {}
        )

    async def embed(self, texts: list[str], input_type: InputType) -> list[list[float]]:
        out: list[list[float]] = []
        for i in range(0, len(texts), _BATCH):
            response = await self._client.embeddings.create(
                model=self._model, input=texts[i : i + _BATCH], encoding_format="float", **self._extra
            )
            out += [d.embedding for d in response.data]
        return out


class VoyageEmbeddings:
    _URL = "https://api.voyageai.com/v1/embeddings"

    def __init__(self, settings: Settings) -> None:
        if not settings.voyage_api_key:
            raise RuntimeError("VOYAGE_API_KEY is required when EMBEDDING_PROVIDER=voyage.")
        self._key = settings.voyage_api_key
        self._model = settings.embedding_model
        self._dimension = settings.embedding_dimension

    async def embed(self, texts: list[str], input_type: InputType) -> list[list[float]]:
        out: list[list[float]] = []
        async with httpx.AsyncClient(timeout=60, headers={"Authorization": f"Bearer {self._key}"}) as client:
            for i in range(0, len(texts), _BATCH):
                response = await client.post(self._URL, json={
                    "model": self._model, "input": texts[i : i + _BATCH],
                    "input_type": input_type, "output_dimension": self._dimension,
                })
                response.raise_for_status()
                out += [d["embedding"] for d in response.json()["data"]]
        return out


def create_embeddings(settings: Settings) -> Embeddings:
    providers = {"openai": OpenAIEmbeddings, "voyage": VoyageEmbeddings}
    return providers[settings.embedding_provider](settings)
