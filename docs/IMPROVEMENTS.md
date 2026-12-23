# Weak points and future improvements

Review of the site as of 2026-12-14 (after the checklist and measurer release). Ordered by impact within
each section. Effort: S (< 1 h), M (a session), L (several sessions). Move items into `docs/PROGRESS.md`
"Next" when you start them, and record lasting choices in `docs/DECISIONS.md`.

## A. Weak points

### Content and trust (YMYL)

| # | Weak point | Why it matters | Fix | Effort |
|---|---|---|---|---|
| A1 | **Partly done 2026-12-14:** all guides have "Fuentes"; EN 16890 / EN 1130 and AEP pages still unverified (unreadable by our tools). Was: **Only 1 of 5 guides cites a source.** `sueno-seguro` links AEP; `como-elegir`, `medidas`, `saco-de-dormir-tog` and `lista-recien-nacido` have none, though they state norms (UNE-EN 16890, EN 716, EN 1130) and a TOG table | Google treats baby sleep as YMYL; unsourced health/safety claims hurt ranking and trust, and contradict our own rule | Add a "Fuentes" section to each guide (AEP, ministry/OCU, the standard's official summary, manufacturer TOG tables); bump `updated` | M |
| A2 | **No "who we are / how we choose" page, no author** | E-E-A-T: readers and Google can't see who stands behind the advice | `/quienes-somos/` explaining method (criteria, sources, no testing, AI use), linked from footer and guides | S |
| A3 | **Done 2026-12-14:** mattress pages enriched (284–468 words), accessory pages `noindex`. Was: **Product pages are generic "types"** (18 pages like "Colchón de cuna 60 × 120 espuma") with short summaries | Risk of thin / near-duplicate content; little reason to land there from search | Either enrich them (what to check, size advice, FAQ) or `noindex` the weakest and link to the size pages instead | M |
| A4 | **Amazon search links show whatever Amazon ranks**, possibly products against our own advice (pillows, chichoneras, non-EN 16890 mattresses) | Conflicts with "safety first"; lower conversion than a specific listing | Pin verified ASINs for the top sizes (skill `pin-asin`); refine `search` words (e.g. add "16890") | M |
| A5 | All guides share `updated: 2026-12-11` and there's no review cadence | Dates stop meaning "checked"; YMYL content should be re-reviewed | Quarterly review (session-log reminder or scheduled task) that rechecks sources and bumps `updated` only when actually checked | S |

### Business and measurement

| # | Weak point | Why it matters | Fix | Effort |
|---|---|---|---|---|
| A6 | **Shared tracking ID `solarbalcon-21`** with balcony-solar | Can't tell which site earns | Create `colchondebebe-21` (already planned in `docs/AMAZON.md`) | S |
| A7 | **No measurement at all** (by design) | No idea which page, tool or placement converts, so no data to prioritise | Privacy-friendly options: several Amazon tracking IDs per placement (quiz / size page / checklist), all allowed by Associates; and/or Cloudflare Web Analytics (cookieless) after a DECISIONS entry and privacy-page update | S–M |
| A8 | Not yet in Search Console; site not yet added to the Associates website list | No search data; Amazon may close an account for undeclared sites | Do PROGRESS "Next" item 1 | S |
| A9 | Single merchant (Amazon ~3 %) | Low revenue per mattress (≈ 2–4 €) | Look for Spanish baby shops with affiliate programs (Awin/Tradedoubler) for mattresses and cots | M |

### Engineering

| # | Weak point | Why it matters | Fix | Effort |
|---|---|---|---|---|
| A10 | **Done 2026-12-14** (`test:site` now fails on reuse of the home card). Was: **`test:site` can't catch a missing share card.** `ogImagePath()` silently falls back to the home card, which always exists, so a new page without an `ogCards()` entry passes (CLAUDE.md says the test would fail) | New pages get the generic image unnoticed | Make the fallback explicit only for 404; have `check-site.mjs` fail when a non-home page uses `/og/index.png`, or have `ogImagePath` throw in build | S |
| A11 | **Done 2026-12-23** (size registries tested in `data.test.ts`; share cards by A10). Was: **Several registries must be kept in sync by hand** (`guides.ts`, `ogCards()`, `nav`, `sizes` / `sizePages` / `sizeWords` / `standardSizes`) | Easy to forget one when adding a page or size | Tests: every `sizes` key has a `sizePages`, `sizeWords` and `standardSizes` entry; every built page has its own og card (A10). Long term, derive OG cards from page frontmatter | S |
| A12 | ~~Large single files: `index.astro` (441 lines), `Base.astro` (359 lines)~~ **Done 2026-12-14:** quiz in `components/Quiz.astro`, global CSS in `src/styles/global.css`, `src/lib` split into `schemas/` and `content/`. Still big: `medidor-cuna.astro` (251), `lista-recien-nacido.astro` (246) | Hard to review and change safely | Same pattern for the measurer and checklist when they next change | S |
| A13 | **Done 2026-12-23** (`e2e/`, `pnpm test:e2e`). Was: **No browser tests.** Quiz, measurer and checklist DOM code is untested (only their pure logic is) | A selector or markup change can break a tool with CI green | A few Playwright smoke tests (answer quiz → cards with tagged Amazon links; measurer 60×120 → "exacto"; tick + reload keeps tick) | M |
| A14 | **No JS fallback** (`<noscript>`) for the measurer (quiz done 2026-12-14) | Rare, but a blank tool looks broken | A one-line `<noscript>` pointing to `/colchones/` and the size guide | S |
| A15 | **No security headers** (`public/_headers` missing): no CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` | Cheap hardening, small trust/SEO signal | Add `public/_headers` (Cloudflare static assets supports it); CSP `default-src 'self'` with JSON-LD allowed | S |
| A16 | `www.colchondebebe.com` not attached (noted in `wrangler.jsonc`) | Visitors typing www get an error | Redirect rule www → apex in Cloudflare | S |
| A17 | **Done 2026-12-23** (Renovate, `renovate.json`). Was: No dependency update automation; pins are exact (astro, wrangler, resvg) | Security fixes arrive only when someone remembers | Dependabot or Renovate weekly, grouped, CI gates them | S |
| A18 | ~~Leftovers from balcony-solar: German law refs in `operator.ts`, "Impressum" in `operator.yaml`~~ **Done 2026-12-14** | Confusing; the site is Spain-only | Reword to LSSI only | S |
| A19 | ~~Untracked screenshots in the repo root~~ **Done 2026-12-14:** deleted, `/*.png` ignored | | | |
| A20 | Operator's NIF and home address are in a public repo (needed on `/aviso-legal/` by LSSI, but the repo also keeps history) | Personal data exposure is wider than the site itself | Acceptable trade-off if intentional; otherwise consider a business/coworking address. Record the choice in DECISIONS | S |

### UX

| # | Weak point | Fix | Effort |
|---|---|---|---|
| A21 | Quiz answers aren't in the URL, so results can't be shared or bookmarked, and back/forward loses them | Mirror answers into `?medida=60x120&material=…` with `history.replaceState`; read on load | S |
| A22 | Measurer result isn't shareable either | Same pattern (`?ancho=&largo=`) | S |
| A23 | Checklist ticks are per-browser only | Fine for privacy; offer "copiar/compartir lista" as text instead of any sync | S |

## B. Future improvements (roadmap)

Grouped by goal; the first three groups are where the traffic and revenue are.

### 1. Win more searches (content)
1. **Compatibility pages per popular cot / co-sleeper model** ("colchón para cuna X"), sizes from
   manufacturer manuals only (PROGRESS item 3). High intent, low competition.
2. New guides: cuándo cambiar el colchón, cuna de viaje (colchón extra = riesgo), protector de colchón,
   chichoneras (por qué no), temperatura de la habitación, colchón de segunda mano.
3. ~~**TOG calculator** (`/calculadora-tog/`)~~ **Done 2026-12-14** (room temperature vs 16–20 °C and example chart rows;
   no clothing advice until a source covers it).
4. Comparison tables by material (espuma vs coco vs látex vs muelles) built from the schema enums, not
   from invented specs.

### 2. Convert better
1. Pin verified ASINs for 60×120 and 70×140 (PROGRESS item 2), recheck them on a schedule (skill
   `pin-asin`, plus a recheck routine like balcony-solar's).
2. Contextual CTAs: from each guide to the right size page/tool, not only to the quiz.
3. Per-placement tracking IDs (A7) to learn which CTAs work.

### 3. Grow the audience
1. Pinterest pins for the checklist and the TOG table (PROGRESS item 5); printable PDF of the checklist.
2. Search Console + Bing Webmaster Tools; monitor queries to plan pages.

### 4. Engineering health
1. A15–A16 (headers, www).
2. Split the measurer and checklist pages like the quiz (A12).
3. Lighthouse budget in CI (performance, accessibility ≥ 95) to protect the light, static pages.

### 5. Longer term (needs a decision first)
- Creators API (only after qualifying sales) → real product images and availability, legally.
- Catalan version (`/ca/`) if Search Console shows demand; would need an i18n layer (see the Spanish-only
  decision).
- Shared code with balcony-solar (OG renderer, check-site, Amazon helpers) as a small internal package,
  if both sites keep evolving in parallel.
