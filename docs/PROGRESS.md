# Progress

## 2026-12-11 · Initial site
- Astro project modelled on balcony-solar: home with 3-question quiz, `/colchones/` by size, `/accesorios/`, one page per product (`/producto/<id>/`), 3 guides, `/divulgacion/`, legal notice + privacy (operator data copied from balcony-solar), 404, sitemap, robots.
- 18 catalogue entries (11 mattress types, 7 accessories) linking to Amazon.es searches.
- `pnpm check`, `pnpm build`, `pnpm test` pass.

## Next
1. Add this site to the Associates website list (tag `solarbalcon-21` is set). Optional: own tracking ID for separate reports.
2. Domain colchondebebe.com bought (2026-12-11) and set in config. Add it as a zone in Cloudflare (nameservers) before the first deploy; set repo variable `SITE_URL=https://colchondebebe.com`.
3. Create the GitHub repo and copy the deploy workflow from balcony-solar (`.github/workflows/deploy.yml`).
4. Pin verified products (`asin`) for the most common sizes (60×120, 70×140).
5. More guides for SEO: "mejor colchón cuna 60x120", "colchón cuna de colecho", "protector colchón cuna", "saco de dormir TOG".
