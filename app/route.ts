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

/** FAQ structured data, built from the visible FAQ so the two always match. */
function faqJsonLd(page: string): string {
  const items = [
    ...page.matchAll(
      /<details name="faq"><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g,
    ),
  ];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([, name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  });
}

export async function GET() {
  const read = (path: string) => readFile(join(process.cwd(), path), "utf8");
  const [page, css] = await Promise.all([
    read("app/m4-home.html"),
    read("public/m4/style.css"),
  ]);
  // Inlined so the page never renders, or measures itself, without styles.
  const html = page
    .replace(
      '<link rel="stylesheet" href="/m4/style.css">',
      () => `<style>${css}</style>`,
    )
    .replace(
      "</head>",
      () =>
        `<script type="application/ld+json">${faqJsonLd(page)}</script>\n</head>`,
    );
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
