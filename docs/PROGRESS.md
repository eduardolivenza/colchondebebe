# Progress

## 2026-12-11 · Initial site
- Astro project modelled on balcony-solar: home with 3-question quiz, `/colchones/` by size, `/accesorios/`, one page per product (`/producto/<id>/`), 3 guides, `/divulgacion/`, legal notice + privacy (operator data copied from balcony-solar), 404, sitemap, robots.
- 18 catalogue entries (11 mattress types, 7 accessories) linking to Amazon.es searches.
- `pnpm check`, `pnpm build`, `pnpm test` pass.

## 2026-12-11 · Live
- Deployed to https://colchondebebe.com via GitHub Actions (Cloudflare secrets set). Live check retries while a new domain starts resolving.

## 2026-12-11 · UI and SEO pass
- New look: sticky header with section highlight, scrolling nav on mobile, compact product cards with illustrations, home with trust points, size tiles, categories, guides and FAQ; product pages with a buy box.
- SEO: landing page per size (`/colchones/<size>/`), share images for every page, JSON-LD (Organization, WebSite, BreadcrumbList, FAQPage, ItemList, Article with dates and image), theme-color, new guide "saco de dormir TOG".

## Next
1. Add colchondebebe.com to the Associates website list (tag `solarbalcon-21` is set) and to Google Search Console (submit the sitemap).
2. Pin verified products (`asin`) for the most common sizes (60×120, 70×140).
3. More guides for SEO: "mejor colchón cuna 60x120", "colchón cuna de colecho", "protector colchón cuna", "saco de dormir TOG".
