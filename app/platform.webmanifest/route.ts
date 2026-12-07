import { PLATFORM_BG } from "@/lib/platform/app-icon";

/**
 * What lets a restaurant's team add The Pass to an iPad or iPhone home
 * screen and open it full screen, like an app: the host stand on the
 * iPad, the morning pass on a phone. It lives outside /r so the browser
 * can fetch it without a session (manifests are fetched without cookies).
 * Scope is the whole origin so the sign-in page stays inside the app.
 */
export function GET() {
  const manifest = {
    id: "/r",
    name: "The Pass",
    short_name: "The Pass",
    description: "Reservations, the host stand and the morning pass for your restaurant.",
    start_url: "/r",
    scope: "/",
    display: "standalone",
    background_color: PLATFORM_BG,
    theme_color: PLATFORM_BG,
    icons: [
      { src: "/platform-icon.png?size=192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/platform-icon.png?size=512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/platform-icon.png?size=512&maskable=1", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: { "content-type": "application/manifest+json; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
