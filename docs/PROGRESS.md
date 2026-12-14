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

## 2026-12-11 · Checklist and cot measurer
- `/guias/lista-recien-nacido/`: 31 items in 6 sections with quantities, links to Amazon or our pages, progress bar, print view, ticks remembered in the browser.
- `/medidor-cuna/`: inside size → mattress size, gap per dimension, drawing to scale, links to the size page and Amazon. Added to the nav and linked from home, size pages and the size guide.
- Fixed: on phones the header nav widened the page to ~640 px, so the whole site was zoomed out (live since the UI PR).

## 2026-12-14 · Architecture docs and skills
- `docs/ARCHITECTURE.md` (purpose, system, data model, pages, design, SEO, compliance, quality gates) and `docs/IMPROVEMENTS.md` (23 weak points, roadmap).
- Project skills in `.claude/skills/`: dev-server, add-product, pin-asin, write-guide-page, add-page, edit-checklist, session-log.
- Docs only; no code changed.

## 2026-12-14 · Project structure
- `src/lib/` split into `schemas/` (product, checklist, operator) and `content/` (site, guides, size-pages); logic stays at the top level.
- Home quiz moved to `src/components/Quiz.astro` (with a `<noscript>` fallback); global CSS moved from `Base.astro` to `src/styles/global.css`.
- Removed balcony-solar leftovers (German law refs in the operator schema); root screenshots deleted and `/*.png` ignored.

## Next
1. Add colchondebebe.com to the Associates website list (tag `solarbalcon-21` is set) and to Google Search Console (submit the sitemap).
2. Pin verified products (`asin`) for the most common sizes (60×120, 70×140).
3. Compatibility pages per popular cot / co-sleeper model (sizes from manufacturer sources only).
4. TOG calculator; more guides (cuándo cambiar el colchón, cuna de viaje, protector, chichoneras, temperatura habitación).
5. "Quiénes somos y cómo elegimos" page; Pinterest pins for the checklist.
6. Add sources to the four guides without them and fix the share-image check (`docs/IMPROVEMENTS.md` A1, A10).
