# Colchón de Bebé: project context

Static affiliate site in Spanish about cot mattresses and newborn sleep products, linking to Amazon.es.
Sister project of `../balcony-solar` (same stack and rules).

**Read first:** `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/AMAZON.md` (before touching any link or adding product data).
`docs/ARCHITECTURE.md` explains purpose, architecture and design; `docs/IMPROVEMENTS.md` lists weak points and the roadmap; `docs/SEO-PLAN.md` the SEO audit and plan.

**Skills** (`.claude/skills/`): `dev-server`, `add-product`, `pin-asin`, `write-guide-page`, `add-page`, `edit-checklist`, `session-log`.

## Stack and commands

Astro 7 (static), TypeScript 6 (pinned: `astro check` doesn't support TS 7), pnpm.
`pnpm dev` (http://localhost:4321) · `pnpm check` · `pnpm build` · `pnpm test:unit` (`src/lib/*.test.ts`, Node's test runner) · `pnpm test:site` (internal links + sitemap on `dist/`, after build) · `pnpm test` (both) · `pnpm test:live <url>`.
Hosting: Cloudflare Workers static assets (`wrangler.jsonc`), custom domain colchondebebe.com.

## Git workflow (always)

- Repo: github.com/eduardolivenza/colchondebebe (public). `main` is protected: changes only through a pull request, and the `build` check must pass.
- Branch (`feat/…`, `fix/…`, `docs/…`), commit, push, open a PR. Rebase-merge only.
- `.github/workflows/deploy.yml` runs unit tests, `pnpm check`, build and site checks on every PR; after a merge to `main` it deploys to Cloudflare and checks the live site. Run `pnpm test:unit && pnpm check && pnpm build && pnpm test:site` locally before pushing.
- Merging deploys to production: merge only when the user asks.

## Layout

| Path | Purpose |
|---|---|
| `src/lib/schemas/`, `src/lib/content/`, `src/lib/*.ts` | `src/lib` is split by role: zod schemas for `data/*.yaml`; site text and registries; logic and helpers (tests next to these, `src/lib/*.test.ts`). Browser-side modules never import `astro:*` |
| `data/products/*.yaml` | Catalogue, one file per entry (file name = id). Schema in `src/lib/schemas/product.ts` (categories, sizes, materials, features). No price or rating fields, by design |
| `data/amazon.yaml` | Amazon.es tracking ID and `joined` flag. The Amazon notice shows only when joined |
| `data/operator.yaml` | Site operator; `/aviso-legal/` and `/privacidad/` are built only when `ready: true` |
| `src/lib/amazon.ts` | `amazonUrl()`: `/dp/ASIN` or `/s?k=search`, plus the tag |
| `src/lib/recommend.ts` | Quiz logic (browser): search query from answers, mattress ranking, accessories |
| `src/lib/content/guides.ts` | Guide registry (slug, title, description, updated). Register every page in `src/pages/guias/` |
| `src/lib/content/site.ts` | Site name, nav, mandatory Amazon sentence |
| `src/layouts/Base.astro`, `Guide.astro`, `src/styles/global.css` | Page shell (header, footer with disclosure), guide shell; site-wide CSS and design tokens |
| `src/pages/index.astro`, `src/components/Quiz.astro` | Home; the quiz (form, results, browser script) |
| `src/pages/colchones/index.astro`, `colchones/[size].astro` | Mattresses by size, and one landing page per size (`/colchones/60x120/`…), text in `src/lib/content/size-pages.ts` |
| `src/pages/accesorios.astro`, `producto/[id].astro` | Accessories and one page per catalogue entry, generated from the YAML |
| `src/components/ProductCard.astro`, `Illustration.astro` | Product card (max 3 chips); our own SVG illustrations per category (no Amazon images) |
| `src/lib/seo.ts` | JSON-LD helpers: Organization, WebSite, BreadcrumbList, FAQPage, ItemList. Never Product/Review/AggregateRating |
| `src/lib/og.ts`, `src/pages/og/[...slug].png.ts` | Share images (1200×630) per page, rendered at build with resvg + DejaVu (`src/assets/fonts`). New page types need a card in `ogCards()`: without one the page silently gets the home card (`pnpm test:site` only fails if the image file is missing) |
| `src/pages/medidor-cuna.astro`, `src/lib/fit.ts` | Cot measurer: inside size → standard mattress size and gap (thresholds `MAX_GAP`, `TIGHT`, orientative). Runs in the browser |
| `data/checklist.yaml`, `src/lib/schemas/checklist.ts`, `src/pages/guias/lista-recien-nacido.astro` | Newborn checklist: sections and items linking to a product, an Amazon search or our page. Ticks are kept in `localStorage` (mentioned in the privacy page). Never link infant formula or medicines (tested) |
| `src/pages/[legal].astro` | Legal notice + privacy. Keep it in sync with what the site stores (only the checklist's `localStorage`) |

## Rules

- Health topic: keep safety advice general and sourced (AEP), never claim we tested products, never add ratings or reviews.
- Never hard-code Amazon prices. Only add an `asin` after checking the listing, with a YAML comment (URL + date).
- All user-facing text is Spanish.
