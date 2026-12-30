import { config } from "@/lib/pinterest/client";
import { noStore, resourceMetadata } from "@/lib/pinterest/connector";

export const dynamic = "force-dynamic";

export function GET() {
  const c = config();
  return c ? noStore(resourceMetadata(c)) : noStore({ error: "not_configured" }, 503);
}
