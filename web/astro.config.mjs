// @ts-check
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// The site is static: every page is HTML at build time, and the React components ship no JavaScript (none uses a client: directive). The app window in the hero and the drawings that play step by step run on small scripts of their own, src/demo.ts and src/race.ts.
export default defineConfig({
  // Served from the root of its own domain on Cloudflare (wrangler.jsonc); `site` makes the language alternates full URLs.
  site: "https://wavi.hrkmtsmt.dev",
  integrations: [react()],
  // In-source tests sit in `if (import.meta.vitest)` blocks; defining it as undefined lets the build drop them (https://vitest.dev/guide/in-source).
  vite: { define: { "import.meta.vitest": "undefined" } },
  i18n: {
    // Japanese at /, English at /en/.
    defaultLocale: "ja",
    locales: ["ja", "en"],
    routing: { prefixDefaultLocale: false },
  },
});
