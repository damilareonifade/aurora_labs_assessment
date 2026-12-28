"""
Removes personal data by pattern, at two levels:

  redact_secrets  cards, BVN/NIN, bank accounts, passwords, keys. Nothing needs these, so
                  they are removed before the model, the database, logs or embeddings.
  redact          the above plus emails and phone numbers. For anything kept: saved chats
                  and logs. The model still gets contacts, so it can record a callback.

Patterns catch usual formats, not names, addresses or unusual spellings.
"""
from __future__ import annotations

import re

# The company's own contacts are public and stay readable.
_PUBLIC_EMAILS = {"hello@aurorahills.co"}
_PUBLIC_PHONES = {"2348142069558", "08142069558"}


def _luhn(digits: str) -> bool:
    total = 0
    for i, d in enumerate(reversed(digits)):
        n = int(d) * (2 if i % 2 else 1)
        total += n - 9 if n > 9 else n
    return total % 10 == 0


def _card(match: re.Match) -> str:
    digits = re.sub(r"\D", "", match.group())
    return "[card number removed]" if _luhn(digits) else match.group()


_SECRETS = [
    (re.compile(r"(?<![\d+])\d(?:[ -]?\d){12,18}(?!\d)"), _card),
    (re.compile(r"\b((?:bvn|nin|national id(?:entity)?)(?:\s*(?:number|no\.?|#))?\s*(?:is|:|=)?\s*)\d{11}(?!\d)", re.I),
     r"\1[ID number removed]"),
    # A bare 11-digit number that is not a phone number (070.., 080.., 090..) or a round sum.
    (re.compile(r"(?<![\d+,.₦])(?!0[789][01])(?!\d{5}0{6})\d{11}(?![\d,])"), "[ID number removed]"),
    # Ten digits only next to the word: a bare one may be a budget in naira.
    (re.compile(r"\b((?:account|acct|a/c|nuban)(?:\s*(?:number|no\.?|#))?\s*(?:is|:|=)?\s*)\d{10}(?!\d)", re.I),
     r"\1[account number removed]"),
    (re.compile(r"\b((?:password|passcode|pin|otp|cvv|cvc)\b\s*(?:is|:|=)\s*)(?=\S*[\d!@#$%^&*])\S+", re.I),
     r"\1[secret removed]"),
    (re.compile(r"\bsk-[A-Za-z0-9_-]{16,}"), "[key removed]"),
]
_EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
_PHONE = re.compile(r"(?<![\d₦,.])(?:\+\d{1,3}(?:[ ().-]{0,2}\d){7,12}|0[789][01](?:[ .-]?\d){8})(?!\d)")


def redact_secrets(text: str) -> str:
    for pattern, replacement in _SECRETS:
        text = pattern.sub(replacement, text)
    return text


def redact(text: str) -> str:
    text = redact_secrets(text)
    text = _EMAIL.sub(lambda m: m.group() if m.group().lower() in _PUBLIC_EMAILS else "[email removed]", text)
    return _PHONE.sub(
        lambda m: m.group() if re.sub(r"\D", "", m.group()) in _PUBLIC_PHONES else "[phone removed]", text
    )
