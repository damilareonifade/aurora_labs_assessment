"""A small TTL cache for retrieval results, cleared when documents change."""
from __future__ import annotations

import time


class RetrievalCache:
    def __init__(self, ttl: int, max_entries: int = 500) -> None:
        self._ttl = ttl
        self._max = max_entries
        self._data: dict[str, tuple[float, list[dict]]] = {}

    def get(self, query: str) -> list[dict] | None:
        hit = self._data.get(query)
        if hit is None or hit[0] < time.monotonic():
            return None
        return hit[1]

    def put(self, query: str, value: list[dict]) -> None:
        if len(self._data) >= self._max:
            self._data.pop(next(iter(self._data)))
        self._data[query] = (time.monotonic() + self._ttl, value)

    def clear(self) -> None:
        self._data.clear()
