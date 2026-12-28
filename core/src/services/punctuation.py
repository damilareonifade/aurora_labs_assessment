"""Keep em dashes out of replies. A prompt asks the model not to use them; this makes sure."""
from __future__ import annotations

import re

_DASH = "\u2014"
# A dash, or blanks that might turn out to precede one, at the end of a piece of a stream.
_UNFINISHED = re.compile(f"[ \\t{_DASH}]+$")


class DashFilter:
    """Turns "a — b" into "a, b" in streamed text, even when the pieces split it."""

    def __init__(self) -> None:
        self._held = ""
        self._last = "\n"  # the last character sent; a dash that opens a line is just dropped

    def feed(self, text: str) -> str:
        text = self._held + text
        match = _UNFINISHED.search(text)
        self._held = match.group() if match else ""
        return self._clean(text[: len(text) - len(self._held)])

    def flush(self) -> str:
        held, self._held = self._held, ""
        return "" if _DASH in held else held

    def _clean(self, text: str) -> str:
        if not text:
            return ""
        joined = self._last + text
        joined = re.sub(f"(?<=\\d)[ \\t]*{_DASH}[ \\t]*(?=\\d)", "-", joined)  # ranges
        joined = re.sub(f"(\\n[ \\t]*){_DASH}+[ \\t]*", r"\1", joined)  # opening a line
        joined = re.sub(f"(?<=[,.;:!?])[ \\t]*{_DASH}+[ \\t]*", " ", joined)  # already punctuated
        joined = re.sub(f"[ \\t]*{_DASH}+[ \\t]*", ", ", joined)
        cleaned = joined[1:]
        self._last = cleaned[-1:] or self._last
        return cleaned
