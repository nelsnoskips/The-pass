import { cookies } from "next/headers";
import { getSessionEmail } from "@/lib/studio/session";
import { config, PinterestError, TOKEN_COOKIE, unseal } from "./client";

export const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Every Pinterest endpoint runs through here. While the Pinterest app is on
 * Trial access only people allowed into the studio can use it, which also
 * keeps strangers from spending the Claude key.
 */
export async function withPinterest(run: (token: string) => Promise<Response>): Promise<Response> {
  if (!(await getSessionEmail())) return json({ error: "studio" }, 401);
  const c = config();
  const token = c && unseal("session", (await cookies()).get(TOKEN_COOKIE)?.value, c.secret)?.token;
  if (!token) return json({ error: "signed_out" }, 401);
  try {
    return await run(token);
  } catch (e) {
    if (e instanceof PinterestError) return json({ error: e.code }, e.status);
    return json({ error: "failed" }, 500);
  }
}
