import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionEmail } from "@/lib/studio/session";
import { authorizeUrl, config, cookieOptions, STATE_COOKIE } from "@/lib/pinterest/client";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await getSessionEmail())) redirect("/studio/login");
  const c = config();
  if (!c) redirect("/pinterest");
  const state = randomBytes(24).toString("base64url");
  (await cookies()).set(STATE_COOKIE, state, { ...cookieOptions, maxAge: 600 });
  redirect(authorizeUrl(c, state));
}
