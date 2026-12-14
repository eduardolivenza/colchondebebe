import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { parse } from "yaml";
import { guides } from "./src/lib/content/guides.ts";

// Public URL for canonical links and the sitemap. SITE_URL (env) overrides it,
// e.g. for a preview deployment. Domain bought 2026-12-11.
const site = process.env.SITE_URL || "https://colchondebebe.com";

// Accessory product pages are noindex (src/pages/producto/[id].astro), so they stay out of the sitemap.
const noindexProducts = readdirSync("./data/products")
  .filter((f) => f.endsWith(".yaml"))
  .filter((f) => parse(readFileSync(`./data/products/${f}`, "utf8")).category !== "colchon")
  .map((f) => `/producto/${f.replace(/\.yaml$/, "")}/`);

// lastmod only where we know when the content was last checked: guides (`updated` in the registry).
const guideUpdated = new Map(guides.map((g) => [`/guias/${g.slug}/`, g.updated]));

export default defineConfig({
  site,
  trailingSlash: "always",
  integrations: [
    sitemap({
      // Share images (/og/…png) are not pages; 404 and noindex pages don't belong in it.
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.startsWith("/404") && !path.startsWith("/og/") && !noindexProducts.includes(path);
      },
      serialize: (item) => {
        const updated = guideUpdated.get(new URL(item.url).pathname);
        return updated ? { ...item, lastmod: updated } : item;
      },
    }),
  ],
});
