"""Catalog lookup -> run. Always returns rows; errors are rows too."""
from __future__ import annotations

import logging
import time

from pydantic import ValidationError

from src.services.pii import redact

from .catalog import TOOLS_BY_NAME
from .registry import Tool, ToolContext

logger = logging.getLogger(__name__)


async def execute_tool(
    tool_name: str, tool_input: dict, ctx: ToolContext, tools: dict[str, Tool] | None = None
) -> list[dict]:
    tool = (TOOLS_BY_NAME if tools is None else tools).get(tool_name)
    if tool is None:
        logger.error("unknown tool %r", tool_name)
        return [{"error": f"There is no tool called '{tool_name}'."}]

    start = time.perf_counter()
    logger.info("[%s] %s input=%s", tool.transport, tool_name, redact(str(tool_input)))
    try:
        result = await tool.run(ctx, tool_input)
    except ValidationError as exc:
        # Say what is wrong so the model can correct the call.
        detail = "; ".join(
            f"{'.'.join(map(str, e['loc'])) or 'input'}: {e['msg']}" for e in exc.errors()[:3]
        )
        return [{"error": f"Invalid input for '{tool_name}' - {detail}. Correct it and call again."}]
    except Exception:
        logger.exception("tool %s crashed", tool_name)
        return [{"error": f"'{tool_name}' failed because of a server error."}]
    logger.info(
        "[%s] %s returned %d row(s) in %.0fms",
        tool.transport, tool_name, len(result), (time.perf_counter() - start) * 1000,
    )
    return result
