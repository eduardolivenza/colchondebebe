---
name: add-product
description: Add, update or remove a catalogue entry (mattress type or accessory) in data/products/*.yaml for Colchón de Bebé. Use whenever product data, sizes, materials, features, tips or Amazon search words change.
---

# Add or update a catalogue entry

Read first: `src/lib/schemas/product.ts` (schema and allowed values) and `docs/AMAZON.md`.

Entries are **product types** (size + material + features) that link to an Amazon.es search, not specific
models (decision 2026-12-11). To pin a specific listing, use the `pin-asin` skill.

## File

`data/products/<id>.yaml`; the file name is the id and the URL (`/producto/<id>/`). Kebab-case, Spanish,
descriptive: `colchon-cuna-60x120-latex.yaml`, `protector-colchon-impermeable.yaml`.

```yaml
name: Colchón de cuna 60 × 120 de látex
category: colchon            # colchon | protector | sabanas | saco | cuna | descanso
summary: Una frase con nuestras palabras: para quién es y qué lo distingue.
search: colchon cuna 60x120 latex     # Amazon.es search words, no accents needed
sizes: ["60x120"]            # 60x120 | 70x140 | 50x80 | 50x90 | moises; [] = any size
material: latex              # mattresses only: espuma | viscoelastica | muelles | latex | coco
features: [desenfundable, transpirable]   # desenfundable | doble-cara | transpirable | hipoalergenico | impermeable | en-16890
order: 15                    # lower shows first. Mattresses: 1x = 60x120, 2x = 70x140, 30/31 = minicuna/colecho, 40 = moisés; accessories 10, 20…
tips:
  - "Qué comprobar antes de comprar, en frases cortas y entre comillas."
```

## Rules

1. **No price, rating, review or image fields.** The schema rejects them; never put them in text either.
2. **Mattresses** (`category: colchon`) need `sizes` and `material` (schema refinement).
3. **Only general, true statements.** `summary` and `tips` describe what to check (fit, firmness, cover,
   UNE-EN 16890), never claims about a brand, never "we tested", never "the best".
4. **Safety:** never add pillows, positioners, padded bumpers (chichoneras), duvets or anything against
   AEP safe-sleep advice. Never infant formula or medicines.
5. **`search` words** must return relevant results on amazon.es: try the search in the browser. Keep them
   short (size + type + material); the quiz adds its own words separately.
6. **Quote list items** that contain commas or colons.
7. Spanish only, *tú*, short sentences.

## Removing an entry

Check `data/checklist.yaml` for `product: <id>` first (the build fails on a dangling id), and the unit test
"every size offered in the quiz has at least one mattress".

## After editing

1. `pnpm test:unit && pnpm check && pnpm build && pnpm test:site`.
2. Open `/producto/<id>/`, its size page and the quiz for that size; confirm it appears and the Amazon link
   opens a sensible search with the tag.
3. Note it in `docs/PROGRESS.md` (skill `session-log`).
