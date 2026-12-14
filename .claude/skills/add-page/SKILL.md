---
name: add-page
description: Add a new non-guide page or tool to Colchón de Bebé (e.g. a TOG calculator, "quiénes somos", a compatibility page per cot model) or a new cot size, keeping every registry, share image, nav, sitemap and privacy text in sync. Use for any new route outside /guias/.
---

# Add a page, tool or cot size

Read `docs/ARCHITECTURE.md` (sections 3 and 5) first. For a guide use `write-guide-page` instead.

## A page

1. `src/pages/<slug>.astro` (Spanish slug, kebab-case), wrapped in `Base` with `title` (≤ 60 chars; the
   site name is appended only if it still fits) and `description` (120–155 chars; `test:site` fails
   outside 70–160). Breadcrumbs: `<p class="crumbs">` plus
   `breadcrumbs()` from `src/lib/seo.ts` in `jsonLd`. FAQ blocks get `faqPage()`.
2. **Share image:** add a card to `ogCards()` in `src/lib/og.ts` (`path`, short `tag`, `title`). Without it
   the page gets the home card and `pnpm test:site` fails. Check `dist/og/<slug>.png` looks right
   (≤ 4 lines).
3. Top-level section? Add it to `nav` in `src/lib/content/site.ts` and check the header on a 360 px wide screen:
   the nav scrolls, the page must not get wider.
4. Link it from at least one existing page (home, a guide or a size page): orphan pages rank badly.
5. Reuse the global classes from `src/styles/global.css` (`.card`, `.band`, `.btn`, `.crumbs`, `.lead`, `.note`) and
   the CSS tokens; check light and dark themes.

## A tool (browser code)

Follow the measurer pattern:
- Pure logic in `src/lib/<tool>.ts` with **no `astro:` imports**, plus `src/lib/<tool>.test.ts`.
- Big UI goes in a component (`src/components/<Tool>.astro`, like `Quiz.astro`), so the page stays short.
- The page embeds build-time data as `<script type="application/json" id="…">` (escape `<` with
  `.replace(/</g, "\\u003c")`) and a `<script>` imports the lib and renders.
- Add a `<noscript>` line pointing to a static alternative.
- Thresholds that are orientative are named constants with a comment saying so, plus a DECISIONS entry.
- **Storing anything in the browser** (localStorage, cookies) needs: a DECISIONS entry, the privacy text in
  `src/pages/[legal].astro`, a way to clear it. No analytics or third-party scripts without a decision.

## A new cot size

All of these, or tests and pages break: `sizes` in `src/lib/schemas/product.ts`, `sizePages` in
`src/lib/content/size-pages.ts`, `sizeWords` in `src/lib/recommend.ts`, `standardSizes` (with `page`) in
`src/lib/fit.ts`, and at least one mattress YAML with that size. The quiz options, size tiles, landing
page and share image are generated from `sizes`.

## After

`pnpm test:unit && pnpm check && pnpm build && pnpm test:site`, look at the page, update the layout table
in `CLAUDE.md` if it adds a new kind of file, and log it (`session-log`).
