"""
The ask_user "tool": a question put to the PERSON rather than the database.

A leaf module with no app imports, so both the catalog and the agent loop can use it.
"""
from __future__ import annotations

ASK_USER = "ask_user"
# Key of the row the handler returns; the agent loop sees it, ends the turn and
# sends the question to the UI.
ASK_USER_SENTINEL = "__ask_user__"

_MAX_QUESTIONS = 4
_MAX_OPTIONS = 20


def normalise_questions(raw: object) -> list[dict]:
    """Coerce model-supplied questions into the shape the UI renders. Repairs, rarely rejects."""
    if not isinstance(raw, list):
        return []
    questions: list[dict] = []
    for entry in raw[:_MAX_QUESTIONS]:
        if not isinstance(entry, dict):
            continue
        text = str(entry.get("question") or "").strip()
        if not text:
            continue
        options: list[dict] = []
        seen: set[str] = set()
        for option in (entry.get("options") or [])[:_MAX_OPTIONS]:
            data = option if isinstance(option, dict) else {"label": option}
            label = str(data.get("label") or "").strip()
            if not label or label.casefold() in seen:
                continue
            seen.add(label.casefold())
            options.append({"label": label, "description": str(data.get("description") or "").strip()})
        if len(options) < 2:
            options = []  # one option is not a choice; ask as free text
        questions.append({
            "question": text,
            "multiSelect": bool(options) and bool(entry.get("multiSelect")),
            "options": options,
        })
    return questions


def questions_as_prose(questions: list[dict]) -> str:
    """The same questions as text, so the saved thread reads correctly later."""
    lines: list[str] = []
    for q in questions:
        lines.append(f"**{q['question']}**")
        lines += [
            f"- {o['label']}" + (f": {o['description']}" if o["description"] else "")
            for o in q["options"]
        ]
        lines.append("")
    return "\n".join(lines).strip()
