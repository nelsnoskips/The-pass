import { config } from "@/lib/pinterest/client";
import { noStore, resourceMetadata } from "@/lib/pinterest/connector";

export const dynamic = "force-dynamic";

/** Only /mcp itself has a sign-in. The guide connectors under it are open, so they must not point anyone at Pinterest. */
export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const path = (await params).path?.join("/") ?? "mcp";
  if (path !== "mcp") return noStore({ error: "not_found" }, 404);
  const c = config();
  return c ? noStore(resourceMetadata(c)) : noStore({ error: "not_configured" }, 503);
}
