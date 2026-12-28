import { AGENT_URL, isCrossOrigin } from "@/lib/server";

/** The public website's chat. It reaches only the agent's restricted website endpoint. */
export async function POST(request: Request) {
  if (isCrossOrigin(request)) return Response.json({ detail: "Forbidden." }, { status: 403 });
  let upstream: Response;
  try {
    upstream = await fetch(`${AGENT_URL}/api/v1/site/chat/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.text(),
      signal: request.signal,
    });
  } catch {
    return Response.json({ detail: "The chat is not reachable right now." }, { status: 502 });
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      "Cache-Control": "no-store",
    },
  });
}
