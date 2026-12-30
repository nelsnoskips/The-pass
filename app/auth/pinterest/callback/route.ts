import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { getSessionEmail, safeEqual } from "@/lib/studio/session";
import { config, cookieOptions, exchange, seal, SESSION_SECONDS, STATE_COOKIE, TOKEN_COOKIE, unseal } from "@/lib/pinterest/client";
import { CONNECT_COOKIE, issueCode } from "@/lib/pinterest/connector";
import { continuePage, pinterestPage } from "@/lib/pinterest/page";

export const dynamic = "force-dynamic";

/** Serves the page itself: Pinterest rejects a callback that redirects again. */
export async function GET(req: NextRequest) {
  const c = config();
  if (!c) return pinterestPage("setup");
  const jar = await cookies();
  const expected = jar.get(STATE_COOKIE)?.value;
  const connect = unseal("connect", jar.get(CONNECT_COOKIE)?.value, c.secret);
  jar.delete(STATE_COOKIE);
  jar.delete(CONNECT_COOKIE);
  const q = req.nextUrl.searchParams;
  const state = q.get("state") ?? "";
  const signedIn = Boolean(await getSessionEmail());
  // Started from Claude's connector settings rather than from our own page.
  if (connect && safeEqual(state, connect.state)) {
    if (!signedIn) return pinterestPage("failed", 400);
    const code = q.get("code");
    try {
      return continuePage(code ? issueCode(c, connect, await exchange(c, code)) : null);
    } catch {
      return pinterestPage("failed", 502);
    }
  }
  if (!expected || !safeEqual(state, expected) || !signedIn) return pinterestPage("failed", 400);
  const code = q.get("code");
  if (!code) return pinterestPage("cancelled");
  try {
    const { token, seconds } = await exchange(c, code);
    jar.set(TOKEN_COOKIE, seal("session", { token }, Math.min(seconds, SESSION_SECONDS), c.secret), cookieOptions); // no maxAge: it ends with the browser session
    return pinterestPage("connected");
  } catch {
    return pinterestPage("failed", 502);
  }
}
