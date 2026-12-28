import "server-only";

export const AGENT_URL = process.env.AGENT_URL ?? "http://127.0.0.1:8000";

/** Refuse writes sent by another origin, so another website cannot post through this server. */
export function isCrossOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  return site !== null && site !== "same-origin" && site !== "none";
}
