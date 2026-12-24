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

## 2026-12-11 · Newborn checklist keeps ticks in localStorage
**Why:** a list people fill in over weeks is only useful if it remembers. Data stays in the browser (never sent), only for the function the visitor uses, so no consent banner is needed under LSSI art. 22.2 (strictly necessary for a service the user asked for); the privacy page says so and "Vaciar lista" clears it.

## 2026-12-11 · No infant formula or medicines in the checklist
**Why:** advertising infant formula (preparados para lactantes) is restricted in Spain, and medicines are a health decision for the paediatrician. A unit test fails if the checklist mentions them.

## 2026-12-11 · Cot measurer thresholds are orientative
**Why:** EN 716 / EN 16890 define the fit, but we haven't read their exact figures. The measurer uses the practical "two fingers" rule (≤ 3 cm of play per dimension) and says so; constants in `src/lib/fit.ts`.

## 2026-12-14 · Gap rule = 3 cm, sourced
**Why:** Comunidad de Madrid's consumer page on cots (read 2026-12-14) says the gap between mattress and sides must not exceed 3 cm, which matches `MAX_GAP`. Guides now say "más de 3 cm (unos dos dedos)". A search snippet attributes 2 cm per side to AEP enfamilia, but the page refused our fetch: verify in a browser and tighten if AEP says 2 cm.

## 2026-12-14 · Accessory product pages are noindex
**Why:** 7 accessory pages (protector, sheets, sleeping bag, cot, co-sleeper, thermometer, monitor) had 90–130 words and overlap `/accesorios/` and the guides. Thin pages can weigh down a YMYL site. They stay for visitors and internal links but are `noindex` and out of the sitemap. Reverse per page once it has enough useful, sourced content. Mattress pages were enriched instead (material, features, fit), since each targets a size + material search.

## 2026-12-14 · Site name in titles only when it fits
**Why:** search results cut titles at about 60 characters; the 17-character suffix pushed 11 titles over. `Base.astro` appends it only when the result is ≤ 60.

## 2026-12-14 · TOG table follows a named manufacturer chart
**Why:** there's no official TOG table (The Lullaby Trust says it can't give one). The guide shows Love to Dream's chart as an example and tells readers to follow their own bag's chart; room 16–20 °C comes from the NHS.

## 2026-12-14 · Nunito as the site font
**Why:** the owner asked for a friendlier look; system fonts (DejaVu, Roboto) with heavy bold headings felt technical. Nunito is rounded and readable, OFL-licensed, self-hosted from `@fontsource-variable/nunito` (no third-party requests, no cookies), ≈ 40 KB for the latin file with `font-display: swap`. Alternative: `ui-rounded` system stack (free, but only Apple devices have a rounded system font).

## 2026-12-23 · Renovate for dependency updates, weekly, never automerge
**Why:** security fixes arrive without someone remembering, and the `build` check gates every PR. Same setup as homelab and fest-page: Mend-hosted app, `renovate.json`, Saturdays before 10:00 Europe/Madrid, max 5 open PRs, npm releases wait 3 days (security fixes 1 day), majors only after ticking them in the Dependency Dashboard issue. No automerge, because merging to `main` deploys to production. TypeScript stays below 7 until `astro check` supports it.

## 2026-12-23 · Merge settings as in fest-page, `main` stays protected
Merge commits, squash and rebase are all allowed and the "Update branch" button is off (owner's request). `main` stays protected: a pull request and a passing `build` check, admins included. Replaces the rebase-only rule.

## 2026-12-24 · No generic mattress links for co-sleepers in the cot model guide
**Why:** the Chicco Next2Me and Kinderkraft NESTE GROW manuals allow only the original mattress and warn of suffocation; Jané recommends the same. The guide sends readers to the brand for a replacement and links only bar cots to mattresses. Fewer affiliate clicks, but it's a baby safety topic.
