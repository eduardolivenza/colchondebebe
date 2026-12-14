---
name: pin-asin
description: Verify a specific Amazon.es listing and pin its ASIN to a catalogue entry, or recheck already pinned ASINs (still available, same size/material, still matching our safety criteria). Use when asked to "pin a product", "add an ASIN", "link a specific mattress" or "recheck ASINs".
---

# Pin or recheck an ASIN

An `asin` turns an entry's link from an Amazon search into `/dp/ASIN`. It's a claim that this listing fits
the entry, so it needs evidence read **this session**. Read `docs/AMAZON.md` and the `add-product` skill.

## 1. Find and read the listing

Use the browser (Amazon blocks plain downloads), not signed in, never touch an account. Set delivery to
Spain (postcode `28001`). Read title, "Acerca de este producto", technical details and availability.
Don't solve CAPTCHAs; after two failed tries, stop and report "not checked".

## 2. Accept only if all hold

| Check | Must be |
|---|---|
| Size | Exactly the entry's size (e.g. 60 × 120 cm), stated on the listing |
| Material | Matches `material` |
| Features | Every `features` value of the entry is stated (e.g. removable washable cover) |
| Safety | Firm surface for babies; UNE-EN 16890 declared if the entry has `en-16890`; nothing that contradicts AEP advice |
| Availability | In stock, sold or shipped by Amazon or a seller with a clear track record |
| Thickness (mattresses) | Stated, so readers can compare with their cot's manual |

If one fails, don't pin; report why.

## 3. Write it

```yaml
# ASIN B0XXXXXXXX: https://www.amazon.es/dp/B0XXXXXXXX (checked 2026-12-14: 60x120, espuma, funda lavable, UNE-EN 16890, en stock)
asin: B0XXXXXXXX
```

Keep `search` (still required, used as fallback context). **Never write a price, rating or review count**
anywhere: YAML, commit, PR or report.

## Recheck mode

For every file with `asin:`: reopen the listing and redo the table. Still fine → update the date in the
comment. Unavailable, changed size/material, or now a different product → remove the `asin` line (the
entry falls back to its search) and say so in the report. Unreadable → change nothing, report "not
checked" with the reason.

## After

`pnpm test:unit && pnpm check && pnpm build && pnpm test:site`, then a branch and PR per `CLAUDE.md`
(never merge). PR body: table of entry · ASIN · result, written to a file and passed with `--body-file`.
