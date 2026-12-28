"""
Load the application's data into Postgres:

    python -m scripts.seed              # properties and documents
    python -m scripts.seed homes        # data/*.csv only (no API keys needed)
    python -m scripts.seed documents    # knowledge/ (PDF, .md, .txt; needs an embedding key)

Safe to run again: it replaces what it loaded before.
"""
from __future__ import annotations

import asyncio
import sys
from pathlib import Path

from src.config import USER_ID, get_settings
from src.db import postgres, property_data
from src.services.embeddings import create_embeddings
from src.services.extract import extract_text
from src.services.vector_store import VectorStore

KNOWLEDGE = Path(__file__).resolve().parent.parent / "knowledge"


async def seed_homes(developments, homes) -> None:
    await property_data.load(developments, homes)
    print(f"\nProperties: loaded {len(developments)} developments.\n")
    print(f"  {'Development':<30}{'Homes':>6}{'Available':>11}   From")
    for d in developments:
        own = [h for h in homes if h.development == d.development]
        free = [h for h in own if h.status == "available"]
        price = f"₦{min(h.price_ngn for h in free):,}" if free else "sold out"
        print(f"  {d.development:<30}{sum(h.quantity for h in own):>6}{sum(h.quantity for h in free):>11}   {price}")


async def seed_documents() -> None:
    store = VectorStore(get_settings(), create_embeddings(get_settings()))
    existing = {d["source"]: d["id"] for d in await store.list_documents()}
    print("\nDocuments:")
    for path in sorted(p for p in KNOWLEDGE.iterdir() if p.suffix.lower() in (".pdf", ".md", ".txt")):
        # Replace the earlier copy, so editing a file and seeding again takes effect.
        text = extract_text(path.suffix.lower(), path.read_bytes()).replace("\x00", "")
        result = await store.ingest(USER_ID, path.name, path.name, text)
        if path.name in existing:
            await store.delete_document(existing[path.name])
        print(f"  {path.name} ({result['chunks']} chunk(s))")


async def main(what: str) -> int:
    if what not in ("all", "homes", "documents"):
        print(__doc__)
        return 2
    settings = get_settings()
    try:
        # Check the files before touching the database.
        data = property_data.read_files() if what != "documents" else None
    except property_data.DataError as exc:
        print(f"Nothing was loaded. Fix these in core/data/ and run again:\n\n{exc}")
        return 1
    try:
        await postgres.connect(settings.database_url, settings.embedding_dimension)
    except OSError:
        print("Could not reach Postgres. Start it with `make db`.")
        return 1
    try:
        if data:
            await seed_homes(*data)
        if what != "homes":
            try:
                await seed_documents()
            except Exception as exc:
                print(f"\nDocuments were not loaded: {exc}\nCheck the embedding key in core/.env.")
                return 1
    finally:
        await postgres.disconnect()
    print("\nDone.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else "all")))
