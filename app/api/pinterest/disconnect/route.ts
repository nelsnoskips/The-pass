import { cookies } from "next/headers";
import { config, revoke, TOKEN_COOKIE, unseal } from "@/lib/pinterest/client";
import { json } from "@/lib/pinterest/guard";

export const dynamic = "force-dynamic";

/** Always signs out here, even when Pinterest can't be reached, and says which happened. */
export async function POST() {
  const c = config();
  const jar = await cookies();
  const token = c && unseal("session", jar.get(TOKEN_COOKIE)?.value, c.secret)?.token;
  jar.delete(TOKEN_COOKIE);
  const revoked = !!token && (await revoke(c, token).then(() => true, () => false));
  return json({ revoked });
}
