import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Public URL for canonical links and the sitemap. SITE_URL (env) overrides it,
// e.g. for a preview deployment. Domain bought 2026-12-11.
const site = process.env.SITE_URL || "https://colchondebebe.com";

export default defineConfig({
  site,
  trailingSlash: "always",
  // Share images (/og/…png) are not pages.
  integrations: [sitemap({ filter: (page) => !page.includes("/404") && !page.includes("/og/") })],
});
