import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { getSessionEmail, safeEqual } from "@/lib/studio/session";
import { config, cookieOptions, exchange, seal, STATE_COOKIE, TOKEN_COOKIE } from "@/lib/pinterest/client";
import { pinterestPage } from "@/lib/pinterest/page";

export const dynamic = "force-dynamic";

/** Serves the page itself: Pinterest rejects a callback that redirects again. */
export async function GET(req: NextRequest) {
  const c = config();
  if (!c) return pinterestPage("setup");
  const jar = await cookies();
  const expected = jar.get(STATE_COOKIE)?.value;
  jar.delete(STATE_COOKIE);
  const q = req.nextUrl.searchParams;
  if (!expected || !safeEqual(q.get("state") ?? "", expected) || !(await getSessionEmail())) return pinterestPage("failed", 400);
  const code = q.get("code");
  if (!code) return pinterestPage("cancelled");
  try {
    const { token, seconds } = await exchange(c, code);
    jar.set(TOKEN_COOKIE, seal(token, seconds, c.secret), cookieOptions); // no maxAge: it ends with the browser session
    return pinterestPage("connected");
  } catch {
    return pinterestPage("failed", 502);
  }
}
