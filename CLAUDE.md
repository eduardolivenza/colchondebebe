# Colchón de Bebé: project context

Static affiliate site in Spanish about cot mattresses and newborn sleep products, linking to Amazon.es.
Sister project of `../balcony-solar` (same stack and rules).

**Read first:** `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/AMAZON.md` (before touching any link or adding product data).
`docs/ARCHITECTURE.md` explains purpose, architecture and design; `docs/IMPROVEMENTS.md` lists weak points and the roadmap; `docs/SEO-PLAN.md` the SEO audit and plan.

**Skills** (`.claude/skills/`): `dev-server`, `add-product`, `pin-asin`, `write-guide-page`, `add-page`, `edit-checklist`, `session-log`.

## Stack and commands

Astro 7 (static), TypeScript 6 (pinned: `astro check` doesn't support TS 7), pnpm.
`pnpm dev` (http://localhost:4321) · `pnpm check` · `pnpm build` · `pnpm test:unit` (`src/lib/*.test.ts`, Node's test runner) · `pnpm test:site` (on `dist/` after build: internal links, sitemap, share images, and SEO basics: title ≤ 60, description 70–160, one H1, canonical, no Product/Review JSON-LD) · `pnpm test` (both) · `pnpm test:e2e` (Playwright in the installed Chrome at phone size, after build: quiz, measurer, TOG calculator, checklist, page width) · `pnpm test:live <url>`.
Hosting: Cloudflare Workers static assets (`wrangler.jsonc`), custom domain colchondebebe.com.

## Git workflow (always)

- Repo: github.com/eduardolivenza/colchondebebe (public). `main` is protected: changes only through a pull request, and the `build` check must pass.
- Branch (`feat/…`, `fix/…`, `docs/…`), commit, push, open a PR. GitHub allows merge commits, squash and rebase (same settings as fest-page).
- `.github/workflows/deploy.yml` runs unit tests, `pnpm check`, build, site checks and browser tests on every PR; after a merge to `main` it deploys to Cloudflare and checks the live site. Run `pnpm test:unit && pnpm check && pnpm build && pnpm test:site && pnpm test:e2e` locally before pushing.
- Merging deploys to production: merge only when the user asks.
- Dependency updates: Renovate (`renovate.json`) opens PRs on Saturdays; majors need a tick in the Dependency Dashboard issue. Never automerged.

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
| `src/lib/content/cot-models.ts` | Mattress size per cot model, manufacturer sources only (guide `medida-colchon-por-modelo-cuna`) |
| `src/pages/colchones/index.astro`, `colchones/[size].astro` | Mattresses by size, and one landing page per size (`/colchones/60x120/`…), text in `src/lib/content/size-pages.ts` |
| `src/pages/accesorios.astro`, `producto/[id].astro`, `src/lib/content/product-text.ts` | Accessories and one page per catalogue entry, generated from the YAML; mattress pages get material, feature and fit sections and a built description. Accessory pages are `noindex` and out of the sitemap (`astro.config.mjs`) |
| `src/components/ProductCard.astro`, `Illustration.astro` | Product card (max 3 chips); our own SVG illustrations per category (no Amazon images) |
| `src/lib/seo.ts` | JSON-LD helpers: Organization, WebSite, BreadcrumbList, FAQPage, ItemList. Never Product/Review/AggregateRating |
| `src/lib/og.ts`, `src/pages/og/[...slug].png.ts` | Share images (1200×630) per page, rendered at build with resvg + DejaVu (`src/assets/fonts`). New page types need a card in `ogCards()`; `pnpm test:site` fails if a page other than home uses the home card |
| `src/pages/calculadora-tog.astro`, `src/lib/tog.ts` | TOG calculator: room temperature → in the 16–20 °C range or not, and the matching rows of an example manufacturer chart (no official TOG table exists; the page says to follow the bag's own chart). Runs in the browser |
| `src/pages/medidor-cuna.astro`, `src/lib/fit.ts` | Cot measurer: inside size → standard mattress size and gap (thresholds `MAX_GAP`, `TIGHT`, orientative). Runs in the browser |
| `data/checklist.yaml`, `src/lib/schemas/checklist.ts`, `src/pages/guias/lista-recien-nacido.astro` | Newborn checklist: sections and items linking to a product, an Amazon search or our page. Ticks are kept in `localStorage` (mentioned in the privacy page). Never link infant formula or medicines (tested) |
| `src/pages/[legal].astro` | Legal notice + privacy. Keep it in sync with what the site stores (only the checklist's `localStorage`) |

## Rules

- Health topic: keep safety advice general and sourced (AEP), never claim we tested products, never add ratings or reviews.
- Never hard-code Amazon prices. Only add an `asin` after checking the listing, with a YAML comment (URL + date).
- All user-facing text is Spanish.
