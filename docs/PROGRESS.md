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

## 2026-12-14 · Guide sources and SEO plan
- "Fuentes" added to the 4 guides without them (como-elegir, medidas, saco TOG, lista): NHS, Comunidad de Madrid (cots), Lullaby Trust, Love to Dream (TOG chart), DGT. `updated` bumped for those 4.
- Corrections from the sources: gap "más de dos dedos" → "más de 3 cm (unos dos dedos)"; TOG table now follows a named manufacturer chart (0,2 TOG at 24–27 °C, new 18–22 °C row, no unsourced > 27 °C row) and says there's no official table; room 16–20 °C added; sleeping bag size by weight/height; checklist bath note no longer gives an unsourced 37 °C.
- Not verified (pages unreadable by our tools): AEP enfamilia (403), EUR-Lex / UNE for EN 16890 and EN 1130. Comment in `como-elegir-colchon-bebe.astro`.
- `docs/SEO-PLAN.md`: audit of the build and a phased plan.

## 2026-12-14 · SEO phase 1
- Titles ≤ 60 (suffix only when it fits; shorter hub titles); descriptions extended (guides, moisés, legal) and built for product pages (`src/lib/content/product-text.ts`).
- Mattress product pages: material, "qué significa cada característica" and "cómo comprobar que encaja" sections. Accessory pages `noindex` and out of the sitemap. Sleeping-bag tips aligned with the TOG guide.
- `/guias/` grouped by topic with intro and breadcrumbs. Sitemap `lastmod` for guides. Share cards for /divulgacion/, /aviso-legal/, /privacidad/.
- `test:site` now enforces title, description, one H1, canonical, own share image, no forbidden JSON-LD, noindex out of the sitemap (negative-tested by breaking a built page).

## 2026-12-14 · SEO phase 2: TOG calculator
- `/calculadora-tog/`: room temperature → in the recommended 16–20 °C range or not (NHS, Lullaby Trust) and the matching rows of Love to Dream's chart, shown as an example (no official chart exists). Logic in `src/lib/tog.ts` with tests; FAQ, sources, `<noscript>`, share card.
- Linked from the home page, the sleeping-bag guide (and its sources). Tried in headless Chrome at 390 px: 19, 25,5, 30 °C and invalid input give the expected text; no horizontal overflow.

## 2026-12-14 · SEO phase 2: chichoneras guide
- `/guias/chichoneras-cuna/`: why not to use cot bumpers (asphyxia, entrapment, climbing), bars spacing instead, mesh bumpers (not banned in the US but not needed), the US ban since 2022 vs no ban found in Spain, what to put in the cot. Sources read verbatim: AAP HealthyChildren (es), CPSC, Lullaby Trust, NHS, CDC (es), OCU (2010), Comunidad de Madrid.
- Linked from /accesorios/, sueño seguro, the checklist and mattress product pages. Checked at 390 px.

## 2026-12-14 · Friendlier look
- Nunito font (self-hosted), body text 17 px, balanced headings.
- Quiz answers as compact pills with a ✓ (fixes text overflowing its box on phones).
- Mobile nav fades at the right edge to show it scrolls; product specs stacked on phones; guide notes as a soft info box, tables as rounded cards, coloured list bullets; form controls use the site font.
- Checked in headless Chrome at 390 and 1280 px, light and dark, quiz result and measurer.

## 2026-12-23 · Renovate
- Added `renovate.json` (weekly dependency PRs, see DECISIONS). Config checked with `renovate-config-validator`.

## 2026-12-23 · Browser tests, merge settings
- `e2e/` (Playwright, `pnpm test:e2e`, in CI before the deploy): quiz, cot measurer, TOG calculator, checklist, Amazon links and page width at 360 px. No problems found.
- `data.test.ts` checks that every cot size is in all size registries.
- GitHub merge settings now match fest-page (see DECISIONS).

## 2026-12-24 · Guides link to mattresses
- `medidas-colchon-cuna`: each size links to its page and to an Amazon search. `como-elegir-colchon-bebe`: materials link to a mattress, and one product card per material.
- Site added to Google Search Console and Bing Webmaster Tools (by the owner).
- Quiz browser test reloads per size (it clicked while the page was still scrolling).

## 2026-12-24 · Mattress size by cot model
- New guide `medida-colchon-por-modelo-cuna`, data in `src/lib/content/cot-models.ts` (manufacturer sources only).
- Co-sleeper manuals (Chicco, Kinderkraft) demand the original mattress: added to `/colchones/50x90/`, its product and the sizes guide, which no longer links co-sleepers to an Amazon search.
- Fixed words glued to links on three live pages; `pnpm test:site` now catches it.
- Missing: Chicco sizes (chicco.es blocks automated reading), Maxi-Cosi Iora, Joie Roomie, Cybex. Add from their manuals.

## Next
1. Add colchondebebe.com to the Associates website list (tag `solarbalcon-21` is set).
2. Pin verified products (`asin`) for the most common sizes (60×120, 70×140).
3. Extend `cot-models.ts` with the missing models above; own page per model only if Search Console shows demand.
4. TOG calculator; more guides (cuándo cambiar el colchón, cuna de viaje, protector, chichoneras, temperatura habitación).
5. "Quiénes somos y cómo elegimos" page; Pinterest pins for the checklist.
6. Verify EN 16890 / EN 1130 and AEP's gap figure in a browser.
7. SEO plan phase 0 (Search Console, www redirect: needs the owner's accounts), then phase 2 (`docs/SEO-PLAN.md`).
