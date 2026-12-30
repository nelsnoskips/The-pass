import { createHash } from "node:crypto";
import { safeEqual } from "@/lib/studio/session";
import { config, seal, unseal } from "./client";

/**
 * The Madison 4 connector for Claude, at /mcp. Pinterest is its first tool.
 *
 * We are the sign-in server between Claude and Pinterest, and we hold no
 * records: the code and the access token we hand Claude are the Pinterest
 * token, encrypted so that only this server can open them.
 */
type Config = NonNullable<ReturnType<typeof config>>;
export const CONNECT_COOKIE = "m4-pin-connect";
export const CLAUDE_CALLBACK = "https://claude.ai/api/mcp/auth_callback";
const CLIENT_ID = "claude";
const MAX_SECONDS = 30 * 86400;

export const origin = (c: Config) => new URL(c.redirect).origin;
export const resource = (c: Config) => `${origin(c)}/mcp`;

export const noStore = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export const serverMetadata = (c: Config) => ({
  issuer: origin(c),
  authorization_endpoint: `${origin(c)}/oauth/authorize`,
  token_endpoint: `${origin(c)}/oauth/token`,
  registration_endpoint: `${origin(c)}/oauth/register`,
  response_types_supported: ["code"],
  grant_types_supported: ["authorization_code"],
  code_challenge_methods_supported: ["S256"],
  token_endpoint_auth_methods_supported: ["none"],
  authorization_response_iss_parameter_supported: true,
});

export const resourceMetadata = (c: Config) => ({
  resource: resource(c),
  authorization_servers: [origin(c)],
  bearer_methods_supported: ["header"],
  resource_name: "Madison 4",
});

/** Claude is the only client, so registering returns the same public id each time. */
export function register(uris: unknown) {
  if (!Array.isArray(uris) || !uris.length || !uris.every((u) => u === CLAUDE_CALLBACK)) return null;
  return {
    client_id: CLIENT_ID,
    client_name: "Claude",
    redirect_uris: [CLAUDE_CALLBACK],
    grant_types: ["authorization_code"],
    response_types: ["code"],
    token_endpoint_auth_method: "none",
  };
}

/** The parts of Claude's request we need later, or null when it isn't one we accept. */
export function readRequest(c: Config, q: URLSearchParams) {
  const challenge = q.get("code_challenge") ?? "";
  const ok =
    q.get("client_id") === CLIENT_ID &&
    q.get("redirect_uri") === CLAUDE_CALLBACK &&
    q.get("response_type") === "code" &&
    q.get("code_challenge_method") === "S256" &&
    /^[\w-]{43}$/.test(challenge) &&
    [null, resource(c)].includes(q.get("resource"));
  return ok ? { claudeState: q.get("state") ?? "", challenge } : null;
}

export function issueCode(c: Config, connect: Record<string, string>, t: { token: string; seconds: number }) {
  const until = Date.now() + Math.min(t.seconds, MAX_SECONDS) * 1000;
  const u = new URL(CLAUDE_CALLBACK);
  u.search = new URLSearchParams({
    code: seal("code", { token: t.token, until: String(until), challenge: connect.challenge }, 300, c.secret),
    state: connect.claudeState,
    iss: origin(c),
  }).toString();
  return u.toString();
}

export function redeem(c: Config, f: URLSearchParams) {
  const code = unseal("code", f.get("code") ?? undefined, c.secret);
  const proof = createHash("sha256").update(f.get("code_verifier") ?? "").digest("base64url");
  if (!code || f.get("redirect_uri") !== CLAUDE_CALLBACK || f.get("client_id") !== CLIENT_ID || !safeEqual(proof, code.challenge)) return null;
  const seconds = Math.floor((Number(code.until) - Date.now()) / 1000);
  if (seconds <= 0) return null;
  return { access_token: seal("access", { token: code.token }, seconds, c.secret), token_type: "Bearer", expires_in: seconds };
}

export function bearer(c: Config, req: Request) {
  const value = /^Bearer (.+)$/i.exec(req.headers.get("authorization") ?? "")?.[1];
  return unseal("access", value, c.secret)?.token ?? null;
}
