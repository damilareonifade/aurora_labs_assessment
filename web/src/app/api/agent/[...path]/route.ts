import { AGENT_URL, isCrossOrigin } from "@/lib/server";

const ID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
/** The only agent paths a browser may reach. Add new endpoints here. */
const ALLOWED = new RegExp(
  `^(chat/stream|threads(/${ID})?|documents(/${ID})?|ingest/(text|file))$`,
);
const MAX_BODY_BYTES = 11 * 1024 * 1024;

async function proxy(request: Request, context: RouteContext<"/api/agent/[...path]">) {
  const path = (await context.params).path.join("/");
  if (!ALLOWED.test(path)) return Response.json({ detail: "Not found." }, { status: 404 });

  const writes = request.method !== "GET";
  if (writes && isCrossOrigin(request)) {
    return Response.json({ detail: "Forbidden." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ detail: "Upload is too large." }, { status: 413 });
  }

  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  let upstream: Response;
  try {
    upstream = await fetch(`${AGENT_URL}/api/v1/${path}`, {
      method: request.method,
      headers,
      body: writes ? await request.arrayBuffer() : undefined,
      signal: request.signal,
    });
  } catch {
    return Response.json({ detail: "The agent is not reachable." }, { status: 502 });
  }

  // The body is passed through as a stream, so server-sent events arrive as they happen.
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export { proxy as GET, proxy as POST, proxy as DELETE };
