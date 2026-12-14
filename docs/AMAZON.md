# Amazon Afiliados (amazon.es): rules for this site

Rules copied from balcony-solar `docs/AFFILIATE-PROGRAMS.md` (official pages read 2026-12-02).

| Rule | What it means here |
|---|---|
| Mandatory sentence, clearly visible (Acuerdo Operativo cl. 5) | `AMAZON_NOTICE` in `src/lib/content/site.ts`, shown in the footer and on `/divulgacion/` once `data/amazon.yaml` has `joined: true` |
| Prices and availability only via Amazon links or the Creators API | No price field exists in the product schema. Never type a price into a page |
| No star ratings or customer reviews unless from the API | Not in the schema; JSON-LD must never contain `aggregateRating` / `review` |
| No stored or copied Amazon images | No images yet; use our own illustrations or the API later |
| No price alerts without Amazon's consent | Not planned |
| No link shorteners, cloaking or pop-ups | Plain `amazon.es` links, `rel="sponsored nofollow noopener"` |
| Commission ~3 % "all other categories"; Baby is likely 3 % (check in reports) | Revenue per mattress (≈ 60–150 €) is small; volume and accessories matter |
| Attribution: 24 h after click, 89 days if added to cart | — |

## Setup

1. In Associates Central (same account as `solarbalcon-21`), add this website under *Cuenta > Sitios web*.
2. Create a tracking ID, e.g. `colchondebebe-21`.
3. Set it in `data/amazon.yaml` and `joined: true`.

## Links

- No `asin`: the link is an Amazon.es search (`/s?k=…&tag=…`), allowed as an Associates link. Never breaks, but converts less.
- With `asin`: link to `/dp/ASIN?tag=…`. Only add an ASIN after opening the listing and checking size, material and that it's sold/shipped reliably; add a YAML comment with the URL and check date.
