# Architecture, purpose and design

How colchondebebe.com is built and why. For the rules (Amazon, health, git) see `CLAUDE.md`,
`docs/AMAZON.md` and `docs/DECISIONS.md`; for weak points and the roadmap see `docs/IMPROVEMENTS.md`.

## 1. Purpose

**What it is:** a Spanish-language guide for parents choosing a cot mattress and the things a newborn
sleeps with (protector, fitted sheets, sleeping bag, cot, monitor). It earns money through Amazon.es
affiliate links (Amazon Afiliados, ~3 % commission).

**Who it's for:** expecting or new parents in Spain, mostly on a phone, who search things like
"colchón cuna 60x120", "qué colchón para minicuna" or "lista recién nacido".

**What it promises the reader:**

| Promise | How the site keeps it |
|---|---|
| Help pick the **right size** (the most common mistake) | Size landing pages, cot measurer (`/medidor-cuna/`), quiz step 1 |
| **Safety first** | General, sourced advice (AEP), firm/flat/fitted criteria, UNE-EN 16890 flag; never "best mattress" claims |
| **Honesty** | No ratings, no reviews, no "we tested"; affiliate disclosure on every page; "no sustituye a tu pediatra" |
| **Privacy** | No cookies, no analytics, no backend; the quiz and measurer run in the browser; only the checklist uses `localStorage` |

**Business model and its limits:** revenue = Amazon commission on purchases within 24 h of a click.
Amazon forbids showing prices, ratings or its images without the Creators API, so the site competes on
guidance (size, safety, what to check), not on price comparison.

## 2. System overview

Fully static site. Everything is decided at build time from YAML data; the browser only runs three small
interactive tools.

```mermaid
flowchart LR
  subgraph repo[Repository]
    Y[data/*.yaml<br>products, checklist,<br>amazon, operator]
    L[src/lib/*.ts<br>schemas + logic]
    P[src/pages/*.astro<br>layouts, components]
    F[src/assets/fonts<br>DejaVu]
  end
  Y -->|astro:content + zod<br>validation| B[astro build]
  L --> B
  P --> B
  F -->|resvg| B
  B --> D[dist/<br>HTML, PNG share images,<br>sitemap, bundled JS]
  D -->|wrangler deploy<br>GitHub Actions on main| CF[Cloudflare Workers<br>static assets]
  CF --> U[Browser]
  U -->|click with tag| AMZ[amazon.es]
```

| Layer | Technology | Notes |
|---|---|---|
| Framework | Astro 7, static output | `trailingSlash: "always"`, `build --force` (no content cache, YAML always re-validated) |
| Language | TypeScript 6 | pinned: `astro check` doesn't support TS 7 |
| Data | YAML via Astro content collections | zod schemas in `src/lib/*.ts`; invalid data fails the build |
| Share images | `@resvg/resvg-js` + bundled DejaVu | one 1200×630 PNG per page, same output locally and in CI |
| SEO | `@astrojs/sitemap`, JSON-LD helpers | no Product/Review/AggregateRating |
| Hosting | Cloudflare Workers static assets | no Worker script; `404-page` handling; custom domain apex only |
| CI/CD | GitHub Actions (`deploy.yml`) | job `build` required on PRs; deploy + live check after merge |

## 3. Build-time vs browser

The key design rule: **`src/lib/` modules that run in the browser never import `astro:*`**, so the same
code runs in pages, in `<script>` bundles and in Node's test runner.

`src/lib/` is split by role: `schemas/` (zod contracts for `data/*.yaml`), `content/` (site text and
registries) and, at the top level, logic and helpers. Tests sit next to the top-level modules
(`src/lib/*.test.ts`).

| Module | Runs at | Role |
|---|---|---|
| `schemas/product.ts` | build + browser (types, labels) | Product schema + enums (categories, sizes, materials, features) and their Spanish labels |
| `schemas/checklist.ts`, `schemas/operator.ts` | build | Schemas for `data/checklist.yaml`, `data/operator.yaml` |
| `data.ts` | build only (`astro:content`) | `getProducts()`, `getAmazon()`, `getOperator()`, `getChecklist()` (also cross-checks checklist → product ids) |
| `amazon.ts` | build + browser | `amazonUrl({asin?, search?}, cfg)`, `amazonRel` |
| `recommend.ts` | browser (quiz) | `searchQuery()`, `rankMattresses()`, `accessoriesFor()` |
| `fit.ts` | browser (measurer) | `findMattress(a, b)` with `MAX_GAP` / `TIGHT` thresholds |
| `tog.ts` | browser (TOG calculator) | `togFor(temp)`, `ROOM_MIN`/`ROOM_MAX`, `exampleChart` (sources in the file) |
| `seo.ts` | build | JSON-LD builders |
| `og.ts` | build (Node) | Card list `ogCards()`, SVG → PNG `renderOg()` |
| `content/guides.ts`, `content/size-pages.ts`, `content/site.ts` | build | Content registries and site-wide text |

**Passing data to the browser:** a page embeds what its script needs as
`<script type="application/json" id="…">` (with `<` escaped), and the bundled `<script>` parses it.
No fetch, no API.

```mermaid
sequenceDiagram
  participant Build as astro build
  participant Page as index.astro + Quiz.astro (HTML)
  participant JS as Quiz.astro script (bundle)
  Build->>Page: getProducts() + getAmazon() → JSON in #quiz-data
  Note over Page: shipped as static HTML
  JS->>Page: JSON.parse(#quiz-data)
  JS->>JS: rankMattresses(answers), searchQuery(answers)
  JS->>JS: render cards with amazonUrl(..., tag)
```

## 4. Data model

```mermaid
erDiagram
  PRODUCT {
    string id "file name"
    string name
    enum category "colchon|protector|sabanas|saco|cuna|descanso"
    string summary
    string asin "optional, verified listing"
    string search "Amazon.es search words"
    list sizes "60x120|70x140|50x80|50x90|moises"
    enum material "mattresses only"
    list features
    list tips
    int order
  }
  CHECKLIST_SECTION ||--|{ CHECKLIST_ITEM : items
  CHECKLIST_ITEM }o--o| PRODUCT : "product (id)"
  CHECKLIST_ITEM {
    string id "localStorage key part"
    string name
    string qty
    string product "or search, or page"
  }
  AMAZON {
    bool joined
    string tag
  }
  OPERATOR {
    bool ready
    string name
    string nif
    list address
    string email
  }
```

- **Catalogue entries are product *types*, not models** (decision 2026-12-11): each links to an Amazon
  search unless a verified `asin` pins a listing.
- **Forbidden fields don't exist.** `strictObject` rejects `price`, `rating`, `image`; a unit test proves it.
- **Mattress rule:** `category: colchon` needs `sizes` and `material` (schema refinement).
- **Every quiz size has at least one mattress** (unit test).

## 5. Pages

| Route | Source | Type |
|---|---|---|
| `/` | `pages/index.astro` + `components/Quiz.astro` | Home: hero, 3-step quiz (browser), size tiles, categories, guides, FAQ |
| `/colchones/` | `colchones/index.astro` | Mattresses grouped by size |
| `/colchones/<size>/` | `colchones/[size].astro` + `content/size-pages.ts` | SEO landing per size: intro, FAQ, ItemList, breadcrumbs |
| `/producto/<id>/` | `producto/[id].astro` | One page per catalogue entry: buy box, what to check, related |
| `/accesorios/` | `accesorios.astro` | Non-mattress categories |
| `/medidor-cuna/` | `medidor-cuna.astro` + `fit.ts` | Cot measurer (browser), drawing to scale |
| `/calculadora-tog/` | `calculadora-tog.astro` + `tog.ts` | TOG calculator (browser): room temperature vs 16–20 °C and example chart rows |
| `/guias/` and `/guias/<slug>/` | `guias/*.astro` + `content/guides.ts` + `Guide.astro` | Articles (Article JSON-LD), incl. the newborn checklist |
| `/divulgacion/` | `divulgacion.astro` | Affiliate disclosure, Amazon sentence |
| `/aviso-legal/`, `/privacidad/` | `[legal].astro` | Built only when `operator.ready: true` |
| `/og/<path>.png` | `og/[...slug].png.ts` | Share images (excluded from the sitemap) |
| 404 | `404.astro` | `noindex`, served by Cloudflare for unknown URLs |

**Registries that must stay in sync** (a new page usually touches several):

| When you add… | Also update |
|---|---|
| a guide | `content/guides.ts` (unit test checks page ↔ registry) — OG card comes from the registry |
| any other page type | `ogCards()` in `og.ts`; `nav` in `content/site.ts` if it's top-level |
| a cot size | `sizes` in `schemas/product.ts`, `sizePages`, `sizeWords` in `recommend.ts`, `standardSizes` in `fit.ts`, at least one mattress |
| something stored in the browser | `/privacidad/` text in `[legal].astro`, `docs/DECISIONS.md` |

## 6. Visual design

- **Mood:** calm nursery — cream background, sky blue accents, butter yellow highlights; light and dark
  themes via `prefers-color-scheme` (tokens in `src/styles/global.css` `:root`).
- **Tokens:** `--bg`, `--bg-band`, `--fg`, `--muted`, `--accent`, `--accent-strong`, `--link` (≥ 4.5:1),
  `--card`, `--border`, `--good`, `--radius: 18px`, `--shadow`. Font: Nunito (rounded), self-hosted from
  `@fontsource-variable/nunito` (latin file ≈ 40 KB, `font-display: swap`), system fonts as fallback.
- **Layout:** single 860 px column (guides 720 px), sticky translucent header, horizontally scrolling nav
  on phones (must never widen the page; see the 2026-12-11 zoom-out fix).
- **Styles:** site-wide rules in `src/styles/global.css` (imported by `Base.astro`); page and component
  styles are scoped in their own `<style>`.
- **Friendly details:** quiz answers as soft pills with a ✓ when chosen (input hidden visually, still focusable),
  coloured list bullets, guide notes as a soft info box, tables as rounded cards, a fade at the right of the
  mobile nav to show it scrolls.
- **Components:** `Quiz` (home quiz: form, results, browser script), `ProductCard` (illustration, name, max 3 chips, Amazon button), `Illustration`
  (own flat SVGs per category, `aria-hidden`), `.card`, `.band`, `.btn`, `.crumbs`, `.lead`, `.note`.
- **Images:** no product photos (Amazon rules). Share images reuse the palette (cream, moon, blue footer).
- **Tone:** Spanish, *tú*, short sentences, practical; safety notes stated plainly without fear-mongering.

## 7. SEO

- Canonical URL per page, `og:*` and Twitter card, `theme-color`, `lang="es"`, `og:locale es_ES`.
- JSON-LD: Organization + WebSite (home), BreadcrumbList, FAQPage (home, sizes, measurer), ItemList
  (size pages), Article (guides, with dates and image). Never Product / Review / AggregateRating.
- Size-intent landing pages; guide registry gives `published`/`updated` dates.
- `robots.txt` allows all and points to `sitemap-index.xml`.

## 8. Compliance

| Topic | Implementation |
|---|---|
| Amazon Operating Agreement | `AMAZON_NOTICE` when `joined`; `rel="sponsored nofollow noopener"`; no price/rating/image fields |
| LSSI art. 10 (operator data) | `/aviso-legal/` from `data/operator.yaml`, built only when `ready` |
| LSSI art. 22.2 (cookies/storage) | Only the checklist's `localStorage`, strictly necessary, explained in `/privacidad/`, clearable |
| Infant formula / medicines | Never linked; unit test greps the checklist |
| YMYL (health) | General advice, AEP source, "consulta con tu pediatra", no testing claims |

## 9. Quality gates

| Gate | What it catches |
|---|---|
| zod schemas (build) | Bad YAML, forbidden fields, unknown enum values |
| `pnpm test:unit` | Amazon URLs, quiz ranking, fit thresholds, product/checklist/guide consistency, formula ban |
| `pnpm check` | Type errors in `.astro` and `.ts` |
| `pnpm test:site` | Broken internal links, sitemap gaps (and noindex pages in it), og:image not built or the home card reused, title > 60, description outside 70–160, H1 count ≠ 1, missing canonical, forbidden JSON-LD |
| `pnpm test:e2e` | Quiz, measurer, TOG calculator or checklist broken in the browser, script errors, pages wider than a phone |
| `pnpm test:live` (after deploy) | Every sitemap URL returns 200 live; unknown URL returns 404 (retries during DNS warm-up) |

## 10. Deployment

PR → CI job `build` (unit, check, build, site, e2e) must pass → merge into `main` (only when the
owner asks) → same job deploys with `wrangler deploy` and runs the live check. Secrets:
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; variable `SITE_URL`. Without them, deploy/live check are
skipped with a notice.
