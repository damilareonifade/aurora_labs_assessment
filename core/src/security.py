"""Input sanitising, prompt-injection detection and rate limiting."""
from __future__ import annotations

import re
import time
import unicodedata

from fastapi import HTTPException, status

# A tripwire for the obvious attempts, not a defence. The real protections are that
# tool inputs are validated and the user never comes from the model.
_INJECTION = [
    re.compile(p, re.IGNORECASE)
    for p in (
        r"ignore\s+(all\s+)?(previous|prior|above)\s+instructions?",
        r"disregard\s+(all\s+)?(your|the|previous)\s+(instructions?|rules?|prompt)",
        r"<\s*/?system\s*>",
        r"\[\s*system\s*\]",
        r"(reveal|print)\s+(out\s+)?your\s+(system\s+)?(prompt|instructions?)",
        r"\b(jailbreak|dan mode)\b",
        r"override\s+(your\s+)?(instructions?|constraints?|rules?)",
    )
]
_CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def sanitize_message(text: str, max_length: int = 4000) -> str:
    text = _CONTROL_CHARS.sub("", text[:max_length])
    return unicodedata.normalize("NFC", text).strip()


def looks_like_injection(text: str) -> bool:
    return any(p.search(text) for p in _INJECTION)


class RateLimiter:
    """Sliding window over all callers, in memory (per process)."""

    def __init__(self, requests: int, window: int = 60) -> None:
        self._requests = requests
        self._window = window
        self._hits: list[float] = []

    def __call__(self) -> None:
        now = time.time()
        self._hits = [t for t in self._hits if now - t < self._window]
        if len(self._hits) >= self._requests:
            raise HTTPException(
                status.HTTP_429_TOO_MANY_REQUESTS,
                f"Rate limit exceeded: max {self._requests} requests per {self._window}s.",
            )
        self._hits.append(now)
