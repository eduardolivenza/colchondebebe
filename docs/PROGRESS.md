# Progress

## 2026-12-11 · Initial site
- Astro project modelled on balcony-solar: home with 3-question quiz, `/colchones/` by size, `/accesorios/`, one page per product (`/producto/<id>/`), 3 guides, `/divulgacion/`, legal notice + privacy (operator data copied from balcony-solar), 404, sitemap, robots.
- 18 catalogue entries (11 mattress types, 7 accessories) linking to Amazon.es searches.
- `pnpm check`, `pnpm build`, `pnpm test` pass.

## 2026-12-11 · Live
- Deployed to https://colchondebebe.com via GitHub Actions (Cloudflare secrets set). Live check retries while a new domain starts resolving.

## Next
1. Add colchondebebe.com to the Associates website list (tag `solarbalcon-21` is set) and to Google Search Console (submit the sitemap).
3. Create the GitHub repo and copy the deploy workflow from balcony-solar (`.github/workflows/deploy.yml`).
4. Pin verified products (`asin`) for the most common sizes (60×120, 70×140).
5. More guides for SEO: "mejor colchón cuna 60x120", "colchón cuna de colecho", "protector colchón cuna", "saco de dormir TOG".
