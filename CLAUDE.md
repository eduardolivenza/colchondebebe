# Colchón de Bebé: project context

Static affiliate site in Spanish about cot mattresses and newborn sleep products, linking to Amazon.es.
Sister project of `../balcony-solar` (same stack and rules).

**Read first:** `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/AMAZON.md` (before touching any link or adding product data).

## Stack and commands

Astro 7 (static), TypeScript 6 (pinned: `astro check` doesn't support TS 7), pnpm.
`pnpm dev` (http://localhost:4321) · `pnpm check` · `pnpm build` · `pnpm test` (internal links + sitemap on `dist/`, after build).
Hosting: Cloudflare Workers static assets (`wrangler.jsonc`).

## Layout

| Path | Purpose |
|---|---|
| `data/products/*.yaml` | Catalogue, one file per entry (file name = id). Schema in `src/lib/product.ts` (categories, sizes, materials, features). No price or rating fields, by design |
| `data/amazon.yaml` | Amazon.es tracking ID and `joined` flag. The Amazon notice shows only when joined |
| `data/operator.yaml` | Site operator; `/aviso-legal/` and `/privacidad/` are built only when `ready: true` |
| `src/lib/amazon.ts` | `amazonUrl()`: `/dp/ASIN` or `/s?k=search`, plus the tag |
| `src/lib/recommend.ts` | Quiz logic (browser): search query from answers, mattress ranking, accessories |
| `src/lib/guides.ts` | Guide registry (slug, title, description, updated). Register every page in `src/pages/guias/` |
| `src/lib/site.ts` | Site name, nav, mandatory Amazon sentence |
| `src/layouts/Base.astro`, `Guide.astro` | Page shell (header, footer with disclosure, styles), guide shell |
| `src/pages/index.astro` | Home + quiz |
| `src/pages/colchones.astro`, `accesorios.astro`, `producto/[id].astro` | Listings and product pages, generated from the YAML |
| `src/pages/[legal].astro` | Legal notice + privacy |

## Rules

- Health topic: keep safety advice general and sourced (AEP), never claim we tested products, never add ratings or reviews.
- Never hard-code Amazon prices. Only add an `asin` after checking the listing, with a YAML comment (URL + date).
- All user-facing text is Spanish.
