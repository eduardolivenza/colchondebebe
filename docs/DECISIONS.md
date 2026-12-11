# Decisions

Format: date · decision · why. Add new entries at the bottom.

## 2026-12-11 · Same approach as balcony-solar
Static Astro site, data in YAML (`data/`), Cloudflare Workers static assets, no backend, no runtime AI. Lessons and rules carried over from balcony-solar (Amazon restrictions, operator data, legal pages built only when ready).

## 2026-12-11 · Spanish only, Amazon.es only
**Why:** user request ("links to Amazon Spain"). No i18n layer, so pages and text stay simple. Add specialist baby shops (higher commission) later if they have programs.

## 2026-12-11 · Catalogue = product types with Amazon searches, not specific models
**Why:** specific listings (ASINs) could not be verified when the site was built, and invented specs would be dishonest for a safety product. Each entry describes a type (size + material + features) and links to a matching Amazon.es search. The schema has an optional `asin` to pin a verified product later.

## 2026-12-11 · Safety first, no reviews
**Why:** baby sleep is a health topic (Google YMYL). The site gives general safe-sleep criteria (firm, fitted, UNE-EN 16890, clear cot), cites the AEP, says it doesn't replace a paediatrician, and never claims hands-on testing or shows ratings.

## 2026-12-11 · Quiz runs in the browser, answers never leave it
**Why:** instant, free, privacy-friendly (no cookies, no analytics). Logic in `src/lib/recommend.ts`.

## 2026-12-11 · Reuse the amazon.es tracking ID solarbalcon-21
**Why:** same Associates account, nothing new to set up. This site must be added to the account's website list. Trade-off: earnings are not split per site in the reports; a dedicated tracking ID (e.g. `colchondebebe-21`) would fix that.

## 2026-12-11 · One landing page per cot size
**Why:** people search by size ("colchón cuna 60x120", "colchón minicuna", "colchón cuna colecho"). Each size gets its own page with unique intro, FAQ (FAQPage JSON-LD), ItemList and breadcrumbs, instead of one long page with anchors.

## 2026-12-11 · Own illustrations instead of product photos
**Why:** Amazon forbids storing or copying its images without the API (docs/AMAZON.md). Simple SVGs per category make cards scannable without that risk.

## 2026-12-11 · Share images with resvg, not satori
**Why:** cards are a fixed layout (tag, title, footer), so a hand-written SVG rendered by resvg is enough; satori (used in balcony-solar) adds a dependency for flexbox layout we don't need.
