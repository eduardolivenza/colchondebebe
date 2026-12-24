# SEO plan

Written 2026-12-14 from an audit of the build (`dist/`, 37 pages). No search data yet: the site isn't in
Search Console, so nothing here is based on measured search volume. Phase 0 fixes that, and the later
phases should be re-ordered by what it shows. Related: `docs/IMPROVEMENTS.md` (A1–A5, A16).

## Where we stand

| Strength | Detail |
|---|---|
| Fast, static, mobile-first | No JS frameworks, one self-hosted font (≈ 40 KB), no images except SVG |
| Clean basics | One H1 per page, canonical, sitemap, robots, `lang="es"`, share images on every page |
| Structured data | Organization, WebSite, BreadcrumbList, FAQPage, ItemList, Article, WebApplication |
| Size-intent landing pages | `/colchones/60x120/` etc., 240–600 words with FAQ |
| Sources | Every guide now ends with "Fuentes" (2026-12-14) |

| Gap (measured) | Pages |
|---|---|
| **Titles over 60 characters** (Google cuts them): the suffix " · Colchón de Bebé" adds 17 | `/accesorios/` 84, `/colchones/` 82, `/medidor-cuna/` 72, 8 product pages 63–73 |
| **Thin pages**: under 150 words of content | 10 of 18 `/producto/` pages (90–133 words) |
| **Short meta descriptions** (< 100 characters) | all 18 product pages, `/colchones/moises/`, 3 guides |
| **Weak hub**: `/guias/` has 129 words | `/guias/` |
| No `lastmod` in the sitemap | all |
| No author / "who we are" (E-E-A-T on a YMYL topic) | all |
| www.colchondebebe.com doesn't resolve | — |
| Not in Search Console / Bing; no data | — |

## Phase 0 · Measure (do first, S)

1. **Done by 2026-12-24.** Add the domain to **Google Search Console** (DNS verification in Cloudflare) and **Bing Webmaster
   Tools**; submit `sitemap-index.xml`.
2. **www → apex redirect** (Cloudflare redirect rule) so links to www aren't lost.
3. Dedicated Amazon tracking ID, ideally one per placement (quiz, size pages, product pages, checklist),
   to connect rankings to revenue (IMPROVEMENTS A6–A7).
4. After 4–6 weeks: export queries by page, and use them to re-order phases 2–3.

## Phase 1 · On-page fixes (S–M, one or two PRs) — done 2026-12-14

Result: every indexable title ≤ 60 characters, descriptions ≥ 89 (mattress pages 128–154), mattress
pages 284–468 words, accessory pages `noindex`, guides with `lastmod`, and `test:site` enforces it.

| # | Change | How |
|---|---|---|
| 1.1 | **Titles ≤ 60 chars** | In `Base.astro`, append " · Colchón de Bebé" only when the title is short enough; shorten the hub titles (e.g. "Accesorios para el sueño del bebé", "Colchones de cuna por medida", "Medidor de cuna: qué colchón necesitas") |
| 1.2 | **Descriptions 120–155 chars** | Product pages: build from `summary` + size + material + "qué comprobar" instead of the bare summary; extend the short size and guide descriptions |
| 1.3 | **Thin product pages** | Mattress types: add a "Qué comprobar" block by size and material, the size FAQ, and links to the measurer and guide (target 300+ words). Accessories (protector, sheets, sleeping bag, thermometer, monitor, cot): either enrich the same way or `noindex` them and drop them from the sitemap, keeping `/accesorios/` as the indexed page |
| 1.4 | **`/guias/` hub** | Short intro, guides grouped (elegir colchón · sueño seguro · preparar la llegada), each with its description |
| 1.5 | **`lastmod` in the sitemap** | `@astrojs/sitemap` `serialize()`: guides from `updated` in `content/guides.ts`, other pages from the build date of their data |
| 1.6 | **Guard rails in CI** | Extend `scripts/check-site.mjs`: fail on title > 60, description outside 70–160, more than one H1, missing canonical, JSON-LD with `Product`/`Review`/`AggregateRating`, and pages that use the home share image (IMPROVEMENTS A10) |

## Phase 2 · Content for real searches (M–L, one page per PR)

Order by Search Console data once available; until then, by how directly the page helps choose a size or
stay safe. Every page follows `write-guide-page` / `add-page` (sources read that session, no claims of
testing).

| Cluster | Pages | Notes |
|---|---|---|
| **Sizes** (core) | `/colchones/40x80/`, `/colchones/45x85/` if data shows demand; "grosor del colchón de cuna" section on each size page | `fit.ts` already knows these sizes |
| **Cot / co-sleeper compatibility** | "Colchón para cuna de colecho: medidas por modelo" (table of popular models with the size from each manufacturer's manual) | High intent. Sizes only from manuals read that session; factual, no logos, no implied partnership |
| **Safety questions** | Cuándo cambiar el colchón · Colchón de segunda mano · ~~Chichoneras (por qué no)~~ (done 2026-12-14) · Temperatura de la habitación del bebé · Cuna de viaje: colchón extra sí o no | YMYL: sources in every section |
| **Accessories that fit the size** | Protector de colchón de cuna · Sábanas bajeras: medidas | Natural links to product pages |
| **Tools** | ~~Calculadora de TOG (`/calculadora-tog/`)~~ **done 2026-12-14**: room temperature vs 16–20 °C and example chart rows. No clothing advice (no source read) | Linkable asset; same pattern as the measurer |

## Phase 3 · Trust and links (ongoing)

1. **"Quiénes somos y cómo elegimos"** page: who runs the site, method (criteria, sources, no testing, AI
   help disclosed), how we earn money. Link from footer and every guide; reference it as `author` /
   `publisher` in Article JSON-LD.
2. **Shareable assets**: printable PDF of the newborn checklist; Pinterest pins for the checklist, TOG
   table and size table (worth testing: whether it brings visits is unmeasured).
3. **Outreach**: offer the measurer and checklist to parenting blogs, forums and midwife/antenatal class
   resources as free tools (no paid links: they'd need `rel="sponsored"` and risk penalties).
4. **Freshness**: review each guide's sources every quarter and bump `updated` only when rechecked.

## Phase 4 · Technical hygiene (S)

- Security headers via `public/_headers` (IMPROVEMENTS A15).
- Lighthouse CI budget (performance, accessibility, SEO ≥ 95) on PRs.
- `<noscript>` for the measurer (A14) so its page still says what to measure without JS.

## Not planned (and why)

- **Product / Review / AggregateRating markup**: no prices or reviews by Amazon rules and honesty
  (`docs/AMAZON.md`).
- **FAQ rich results as a goal**: since August 2023 Google shows them mainly for government and health sites. The
  FAQPage markup stays (cheap, harmless); don't add FAQs just for it.
- **Mass-produced pages** (one per brand × size) and AI text without sources: risky on a YMYL topic.
- **Catalan / other languages**: only if Search Console shows demand (see `docs/DECISIONS.md`).

## How we'll know it works

| Metric | Source | Check |
|---|---|---|
| Impressions and clicks per cluster (sizes, safety, checklist, tools) | Search Console | monthly |
| CTR of pages whose titles changed in 1.1–1.2 | Search Console, compare 4 weeks before/after | once |
| Pages indexed vs submitted | Search Console | monthly |
| Amazon clicks and orders per placement | Associates reports per tracking ID | monthly |
