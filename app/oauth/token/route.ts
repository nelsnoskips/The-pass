import { config } from "@/lib/pinterest/client";
import { noStore, redeem } from "@/lib/pinterest/connector";

export async function POST(req: Request) {
  const c = config();
  if (!c) return noStore({ error: "temporarily_unavailable" }, 503);
  const form = new URLSearchParams(await req.text());
  if (form.get("grant_type") !== "authorization_code") return noStore({ error: "unsupported_grant_type" }, 400);
  const token = redeem(c, form);
  return token ? noStore(token) : noStore({ error: "invalid_grant" }, 400);
}
