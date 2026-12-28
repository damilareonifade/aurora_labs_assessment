"""Keep the newest history that fits the token budget."""
from __future__ import annotations


def estimate_tokens(text: str) -> int:
    return len(text) // 4 + 1  # rough on purpose: it only decides where to cut


def trim_history(messages: list[dict], max_tokens: int) -> list[dict]:
    kept: list[dict] = []
    used = 0
    for message in reversed(messages):
        used += estimate_tokens(message["content"])
        if used > max_tokens:
            break
        kept.append({"role": message["role"], "content": message["content"]})
    kept.reverse()
    while kept and kept[0]["role"] != "user":
        kept.pop(0)
    return kept
