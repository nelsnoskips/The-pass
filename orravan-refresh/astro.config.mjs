import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Preview build of the Orravan live-site refresh. It is served from the
// studio's deploy preview under /orravan-refresh, so every link and asset
// goes through `base`.
export default defineConfig({
  base: "/orravan-refresh",
  trailingSlash: "always",
  build: { format: "directory" },
  vite: { plugins: [tailwindcss()] },
});
