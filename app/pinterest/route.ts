import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionEmail } from "@/lib/studio/session";
import { config, TOKEN_COOKIE, unseal } from "@/lib/pinterest/client";
import { pinterestPage } from "@/lib/pinterest/page";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await getSessionEmail())) redirect("/studio/login");
  const c = config();
  if (!c) return pinterestPage("setup");
  return pinterestPage(unseal("session", (await cookies()).get(TOKEN_COOKIE)?.value, c.secret) ? "connected" : "ready");
}
