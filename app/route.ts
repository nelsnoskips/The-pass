import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * The Madison 4 homepage. It is a self-contained page (app/m4-home.html,
 * with its styles, script and images in public/m4/), so it skips the root
 * layout and The Pass's styles. Read once at build time and served as
 * static HTML. A rewrite to a file in public/ works with `next start` but
 * 404s on Netlify.
 */
export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(join(process.cwd(), "app/m4-home.html"), "utf8");
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
