---
name: dev-server
description: Start, stop, check, test and build the Colchón de Bebé Astro site. Use when asked to run, preview, build, type-check or test the site, or to confirm a change works.
---

# Dev server, build and tests

Run everything from the project root (`colchondebebe/`).

| Task | Command |
|---|---|
| Start dev server | `pnpm dev` (http://localhost:4321; add `--host` to expose it) |
| Status / logs / stop | `pnpm astro dev status` · `pnpm astro dev logs` · `pnpm astro dev stop` |
| Unit tests | `pnpm test:unit` (`src/lib/*.test.ts`, Node's test runner, no build needed) |
| Type-check | `pnpm check` (must show 0 errors) |
| Production build | `pnpm build` (`astro build --force`: re-validates all YAML, no cache) → `dist/` |
| Site checks | `pnpm test:site` (after build: internal links, sitemap, share images) |
| Browser tests | `pnpm test:e2e` (after build: tools and phone layout, needs Google Chrome) |
| Everything CI runs | `pnpm test:unit && pnpm check && pnpm build && pnpm test:site && pnpm test:e2e` |
| Live check | `pnpm test:live https://colchondebebe.com` |
| Preview build | `pnpm preview` |

Notes:
- Astro 7's `astro dev` runs in the background and the command returns at once. Confirm with
  `curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/` (expect `200`).
- A YAML validation error stops the dev server; the reason is only in `pnpm astro dev logs`
  (`.astro/dev.log`). After data changes, if pages show old data or 500, stop and start again.
- TypeScript must stay on 6.x (`astro check` doesn't support TS 7, see `docs/DECISIONS.md`).
- Under WSL, other devices on the network need Windows port forwarding.
- Screenshots for checking the UI go to the session scratchpad, not the repo root.

Before saying a change works: run the full CI line above, and for UI changes look at the page (phone width
~390 px and desktop, light and dark). The quiz (`/`), measurer (`/medidor-cuna/`) and checklist
(`/guias/lista-recien-nacido/`) have browser code with no automated DOM tests: try them by hand.
