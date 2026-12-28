"""Text out of an uploaded or seeded file."""
from __future__ import annotations

import io

from pypdf import PdfReader


def extract_text(extension: str, data: bytes) -> str:
    if extension == ".pdf":
        return "\n\n".join(page.extract_text() or "" for page in PdfReader(io.BytesIO(data)).pages)
    return data.decode("utf-8")
