import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Public URL for canonical links and the sitemap. SITE_URL (env) overrides it,
// e.g. for a preview deployment. Change the default once the domain is bought.
const site = process.env.SITE_URL || "https://colchondebebe.com";

export default defineConfig({
  site,
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
});
