"""Input base classes shared by tool modules."""
from __future__ import annotations

from pydantic import BaseModel, ConfigDict, ValidationError, model_validator


class FilterInput(BaseModel):
    """
    For READ tools. Models send "" or a word instead of omitting an optional filter, so
    empty strings become None and an invalid optional value is dropped: the query runs
    without that filter instead of failing.
    """

    @model_validator(mode="wrap")
    @classmethod
    def _lenient(cls, data, handler):
        if not isinstance(data, dict):
            return handler(data)
        data = {k: v for k, v in data.items() if v not in ("", None)}
        try:
            return handler(data)
        except ValidationError as exc:
            bad = {e["loc"][0] for e in exc.errors() if e["loc"] and e["type"] != "missing"}
            optional = {n for n, f in cls.model_fields.items() if not f.is_required()}
            if not bad & optional:
                raise
            return handler({k: v for k, v in data.items() if k not in bad & optional})


class WriteInput(BaseModel):
    """For WRITE tools: strict. A bad value must fail, never be silently changed."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    @model_validator(mode="before")
    @classmethod
    def _empty_means_omitted(cls, data):
        # Models send "" for a field they are leaving out.
        if not isinstance(data, dict):
            return data
        return {k: v for k, v in data.items() if v not in ("", None)}
