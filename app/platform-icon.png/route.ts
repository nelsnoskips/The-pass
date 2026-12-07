import { platformIconResponse } from "@/lib/platform/app-icon";

const SIZES = new Set([180, 192, 512]);

/** /platform-icon.png?size=180|192|512[&maskable] — the restaurant app's home-screen icon. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const asked = Number(q.get("size") ?? 180);
  const size = SIZES.has(asked) ? asked : 180;
  return platformIconResponse(size, q.has("maskable"));
}
