---
name: write-guide-page
description: Write or update a guide (article) under /guias/ for Colchón de Bebé, e.g. "cuándo cambiar el colchón", "cuna de viaje", "chichoneras". Use whenever writing new content pages about baby sleep, sizes or accessories, or when refreshing an existing guide's sources and date.
---

# Write a guide

Baby sleep is a health (YMYL) topic: trust comes from sources and restraint, not from length.

## Before writing

1. Check `src/lib/content/guides.ts`, `docs/PROGRESS.md` and `docs/IMPROVEMENTS.md` to avoid duplicates.
2. Pick **one search question** the page answers ("¿Cada cuánto hay que cambiar el colchón de la cuna?").
3. Collect facts only from sources **read this session**: AEP (enfamilia.aeped.es), Ministerio de Sanidad,
   OCU, official summaries of the standards (UNE-EN 16890, EN 716, EN 1130), manufacturer manuals. What you
   can't verify is softened ("suele", "consulta el manual") or left out. Never fill gaps from memory.

## Files

1. `src/pages/guias/<slug>.astro`:

   ```astro
   ---
   import Guide from "../../layouts/Guide.astro";
   ---

   <Guide slug="<slug>">
     <p>Respuesta directa en el primer párrafo.</p>
     <h2>…</h2>
     …
     <h2>Fuentes</h2>
     <ul>
       <li>Asociación Española de Pediatría: <a href="https://enfamilia.aeped.es/" rel="noopener">enfamilia.aeped.es</a></li>
     </ul>
   </Guide>
   ```

2. Register it in `src/lib/content/guides.ts` (`slug`, `title` ≤ 60 chars, `description` ≤ 155 chars,
   `published`, `updated` = today). A unit test checks page ↔ registry; the share image comes from the
   registry automatically.

`Guide.astro` already adds the title, lead, "Actualizado el…", the pediatrician note, Article + Breadcrumb
JSON-LD, the quiz CTA and "Otras guías". Don't repeat them.

## Content rules

- Spanish, *tú*, short paragraphs, `h2` sections, tables for thresholds (like the TOG table).
- Never claim testing or personal experience; never rank brands; no prices.
- Product mentions link to our pages (`/producto/<id>/`, `/colchones/<size>/`, `/medidor-cuna/`), which
  carry the Amazon links. Direct Amazon links, if any, use `amazonUrl()` and `rel={amazonRel}`.
- Every safety statement must be covered by a listed source. End with **Fuentes**, always.
- Never mention infant formula brands or medicines as purchases.

## Updating a guide

Recheck its sources, fix what changed, then bump `updated` in `guides.ts`. Bump it **only** if you actually
rechecked; the date tells readers and Google when it was verified.

## After writing

1. Link it from related guides, size pages or tools where it answers a question they raise.
2. `pnpm test:unit && pnpm check && pnpm build && pnpm test:site`; read it on a phone-width viewport.
3. Log it (skill `session-log`).
