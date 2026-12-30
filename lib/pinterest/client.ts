import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/**
 * Pinterest, read only, for one person at a time.
 *
 * Nothing from Pinterest is written anywhere. The access token lives in
 * an encrypted, http-only session cookie, the refresh token is thrown
 * away, and boards and Pins are requested again each time they are shown.
 * Pinterest's terms and our own privacy policy both depend on that, so do
 * not add a cache, a log line or a table here.
 */
const API = "https://api.pinterest.com/v5";
export const TOKEN_COOKIE = "m4-pin";
export const STATE_COOKIE = "m4-pin-state";
const SCOPES = "boards:read,pins:read";
export const SESSION_SECONDS = 8 * 3600;

const env = (k: string) => process.env[k]?.trim() || undefined;

export function config() {
  const id = env("PINTEREST_APP_ID");
  const secret = env("PINTEREST_APP_SECRET");
  if (!id || !secret) return null;
  // Must match the address registered with Pinterest character for character.
  const redirect = env("PINTEREST_REDIRECT_URI") ?? "https://madisonfour.com/auth/pinterest/callback";
  return { id, secret, redirect };
}
type Config = NonNullable<ReturnType<typeof config>>;

export class PinterestError extends Error {
  constructor(public code: "signed_out" | "not_approved" | "rate_limited" | "failed", public status: number) {
    super(code);
  }
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export function authorizeUrl(c: Config, state: string) {
  const u = new URL("https://www.pinterest.com/oauth/");
  u.search = new URLSearchParams({
    client_id: c.id, redirect_uri: c.redirect, response_type: "code", scope: SCOPES, state,
  }).toString();
  return u.toString();
}

// The key comes from the app secret, so changing the secret signs everyone out.
const key = (secret: string) => createHash("sha256").update(`m4-pinterest-session:${secret}`).digest();

/** What a sealed value is for. One kind can never be opened as another. */
type Kind = "session" | "connect" | "code" | "access";

export function seal(kind: Kind, data: Record<string, string>, seconds: number, secret: string) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(secret), iv).setAAD(Buffer.from(kind));
  const body = Buffer.concat([c.update(JSON.stringify({ data, exp: Date.now() + seconds * 1000 }), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString("base64url");
}

export function unseal(kind: Kind, value: string | undefined, secret: string): Record<string, string> | null {
  if (!value) return null;
  try {
    const b = Buffer.from(value, "base64url");
    const d = createDecipheriv("aes-256-gcm", key(secret), b.subarray(0, 12), { authTagLength: 16 }).setAAD(Buffer.from(kind));
    d.setAuthTag(b.subarray(12, 28));
    const { data, exp } = JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8"));
    return exp > Date.now() ? data : null;
  } catch {
    return null;
  }
}

async function call(path: string, init: RequestInit) {
  const res = await fetch(API + path, { ...init, cache: "no-store", signal: AbortSignal.timeout(10_000) }).catch(() => {
    throw new PinterestError("failed", 502);
  });
  if (res.ok) return res;
  const message = String((await res.json().catch(() => null))?.message ?? "");
  if (res.status === 401) throw new PinterestError("signed_out", 401);
  if (message.includes("PINNER_DATA_ACCESS_DENIED")) throw new PinterestError("not_approved", 403);
  if (res.status === 429) throw new PinterestError("rate_limited", 429);
  throw new PinterestError("failed", 502);
}

const form = (c: Config, path: string, body: Record<string, string>) =>
  call(path, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${c.id}:${c.secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(body),
  });

const get = async (token: string, path: string) =>
  (await call(path, { headers: { Authorization: `Bearer ${token}` } })).json();

export async function exchange(c: Config, code: string) {
  const res = await form(c, "/oauth/token", { grant_type: "authorization_code", code, redirect_uri: c.redirect });
  const j = await res.json();
  if (typeof j?.access_token !== "string") throw new PinterestError("failed", 502);
  return { token: j.access_token as string, seconds: Number(j.expires_in) || 3600 };
}

export const revoke = (c: Config, token: string) =>
  form(c, "/oauth/token/revoke", { token, token_type_hint: "access_token" });

type Images = Record<string, { url?: string } | undefined>;
type RawPin = { id?: string; title?: string | null; alt_text?: string | null; media?: { images?: Images; items?: { images?: Images }[] } };

/** Pinterest's own image host only, so a response can never point the server elsewhere. */
export function imageUrl(pin: RawPin, size: "400x300" | "600x"): string | null {
  const images = pin.media?.images ?? pin.media?.items?.[0]?.images;
  const url = images?.[size]?.url ?? images?.["600x"]?.url ?? images?.["400x300"]?.url;
  try {
    const u = new URL(url ?? "");
    return u.protocol === "https:" && u.hostname === "i.pinimg.com" ? u.toString() : null;
  } catch {
    return null;
  }
}

export async function boards(token: string) {
  const list: { id: string; name: string; count: number }[] = [];
  let bookmark = "";
  for (let page = 0; page < 4; page++) {
    const j = await get(token, `/boards?page_size=250${bookmark && `&bookmark=${encodeURIComponent(bookmark)}`}`);
    for (const b of j.items ?? []) list.push({ id: String(b.id), name: String(b.name), count: Number(b.pin_count) || 0 });
    if (!(bookmark = j.bookmark ?? "")) break;
  }
  return list;
}

export async function pins(token: string, board: string, bookmark: string) {
  const j = await get(token, `/boards/${board}/pins?page_size=48${bookmark && `&bookmark=${encodeURIComponent(bookmark)}`}`);
  const items = ((j.items ?? []) as RawPin[]).flatMap((p) => {
    const image = imageUrl(p, "600x");
    return image && p.id ? [{ id: String(p.id), title: p.title || p.alt_text || "", image }] : [];
  });
  return { items, bookmark: (j.bookmark as string | null) ?? null };
}

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"] as const;

/** The browser sends Pin ids, never addresses. The images are held in memory for one request. */
export async function pinImage(token: string, id: string) {
  const url = imageUrl(await get(token, `/pins/${id}`), "600x");
  if (!url) throw new PinterestError("failed", 502);
  const res = await fetch(url, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10_000) }).catch(() => null);
  const type = TYPES.find((t) => res?.headers.get("content-type")?.startsWith(t));
  if (!res?.ok || !type) throw new PinterestError("failed", 502);
  const data = Buffer.from(await res.arrayBuffer());
  if (data.length > 4_000_000) throw new PinterestError("failed", 502);
  return { type, data: data.toString("base64") };
}
