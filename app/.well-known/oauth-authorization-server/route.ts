import { config } from "@/lib/pinterest/client";
import { noStore, serverMetadata } from "@/lib/pinterest/connector";

export const dynamic = "force-dynamic";

export function GET() {
  const c = config();
  return c ? noStore(serverMetadata(c)) : noStore({ error: "not_configured" }, 503);
}
