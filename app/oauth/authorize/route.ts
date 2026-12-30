import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { getSessionEmail } from "@/lib/studio/session";
import { authorizeUrl, config, cookieOptions, seal } from "@/lib/pinterest/client";
import { CONNECT_COOKIE, readRequest } from "@/lib/pinterest/connector";
import { pinterestPage } from "@/lib/pinterest/page";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const c = config();
  if (!c) return pinterestPage("setup", 503);
  const asked = readRequest(c, req.nextUrl.searchParams);
  if (!asked) return pinterestPage("failed", 400);
  // While Pinterest has us on Trial access, only people allowed into the studio can connect.
  if (!(await getSessionEmail())) return pinterestPage("studio", 401);
  const state = randomBytes(24).toString("base64url");
  (await cookies()).set(CONNECT_COOKIE, seal("connect", { ...asked, state }, 600, c.secret), { ...cookieOptions, maxAge: 600 });
  redirect(authorizeUrl(c, state));
}
