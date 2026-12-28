"""Tools that are not business data: asking the user and the knowledge base."""
from __future__ import annotations

from ..ask_user import ASK_USER, ASK_USER_SENTINEL, normalise_questions
from ..escalation import EscalateInput, escalate
from ..knowledge_base import KnowledgeSearchInput, search_knowledge_base
from ..registry import POSTGRES, Tool, ToolContext, custom, user_scoped


async def _ask_user(ctx: ToolContext, args: dict) -> list[dict]:
    questions = normalise_questions(args.get("questions"))
    if not questions:
        return [{"error": "ask_user needs a non-empty 'questions' array. Fix it, or ask in prose."}]
    return [{ASK_USER_SENTINEL: {"questions": questions}}]


async def _search(ctx: ToolContext, args: dict) -> list[dict]:
    return await search_knowledge_base(KnowledgeSearchInput(**args))


TOOLS: list[Tool] = [
    custom(
        {
            "name": ASK_USER,
            "description": (
                "Ask the user to choose from a short list; the app shows a picker. Use it only when the "
                "decision is the user's and you cannot settle it from the conversation, a tool or an obvious "
                "default. Open-ended questions go in prose instead. Calling it ends your turn, so put every "
                "question in one call and call no other tool with it."
            ),
            "input_schema": {
                "type": "object",
                "properties": {
                    "questions": {
                        "type": "array",
                        "minItems": 1,
                        "maxItems": 4,
                        "items": {
                            "type": "object",
                            "properties": {
                                "question": {"type": "string", "description": "A full question."},
                                "multiSelect": {"type": "boolean", "description": "Allow several options."},
                                "options": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "label": {"type": "string"},
                                            "description": {"type": "string"},
                                        },
                                        "required": ["label"],
                                    },
                                },
                            },
                            "required": ["question", "options"],
                        },
                    }
                },
                "required": ["questions"],
            },
        },
        _ask_user,
        label="Asking you a question",
    ),
    custom(
        {
            "name": "search_knowledge_base",
            "description": (
                "Search the company's documents: process, policies, legal and product terms, FAQs and "
                "glossary. Returns text passages with their source. Never use it for facts that change, "
                "such as prices, availability or balances; the live-data tools hold those."
            ),
            "input_schema": {
                "type": "object",
                "properties": {"query": {"type": "string", "description": "What to look for, in plain words."}},
                "required": ["query"],
            },
        },
        _search,
        transport=POSTGRES,
        label="Searching the knowledge base",
    ),
    user_scoped(
        EscalateInput, escalate,
        {
            "name": "escalate_to_human",
            "description": (
                "Record a question for a person to follow up. Use it only after you said you cannot answer "
                "or cannot do something AND the user agreed to have it passed on. Returns recorded: true."
            ),
            "input_schema": {
                "type": "object",
                "properties": {
                    "question": {"type": "string", "description": "What the user needs, in full."},
                    "contact": {"type": "string", "description": "Phone or email, only if the user gave it."},
                },
                "required": ["question"],
            },
        },
        label="Passing this to the team",
        mutating=True,
    ),
]
