---
name: edit-checklist
description: Add, change or remove items or sections of the newborn checklist (data/checklist.yaml, page /guias/lista-recien-nacido/). Use when asked to change what's on the "lista del recién nacido", its quantities, notes or links.
---

# Edit the newborn checklist

Data: `data/checklist.yaml`. Schema: `src/lib/schemas/checklist.ts`. Page: `src/pages/guias/lista-recien-nacido.astro`.

## Format

```yaml
dormir:                       # section id (top-level key)
  title: Para dormir
  order: 1                    # page order; the loader doesn't keep file order
  intro: Frase opcional.
  items:
    - { id: bajeras, name: "Sábanas bajeras ajustables", qty: "3", product: sabanas-bajeras-ajustables }
    - { id: silla-coche, name: "Silla de coche (i-Size, R129)", search: "silla coche bebe isize", note: "…" }
    - { id: colchon, name: "Colchón de la medida exacta", page: /medidor-cuna/ }
    - { id: termometro-hab, name: "Termómetro", product: termometro-habitacion, optional: true }
```

Each item links to **at most one** of: `product` (an id in `data/products/`), `search` (Amazon.es search
words), `page` (our path, with trailing slash), or nothing.

## Rules

1. **Item `id`s are stable.** Visitors' ticks are stored in `localStorage` under
   `colchondebebe:lista-recien-nacido` by item id: renaming an id silently unticks it for everyone.
   Change `name` freely; change `id` only when the item really is a different thing.
2. **Never infant formula or medicines** (advertising restrictions, pediatrician's decision). A unit test
   fails on them; don't work around it.
3. Safety: nothing against AEP advice (no pillows, bumpers, duvets, positioners); car seats rear-facing
   i-Size / R129.
4. Quantities are orientative ("2–3"); notes are short and practical.
5. Prefer `product` when a catalogue entry fits (it shows our "what to check" page), else `page`, else a
   precise `search`.
6. Bump `updated` for `lista-recien-nacido` in `src/lib/content/guides.ts`.

## After

`pnpm test:unit && pnpm check && pnpm build && pnpm test:site` (the build fails on unknown product ids).
Open the page: tick an item, reload (tick stays), try "Vaciar lista" and the print view.
