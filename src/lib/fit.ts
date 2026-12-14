// Cot measurer (/medidor-cuna/): from the cot's inside length and width, find the
// standard mattress size that fits and say how much gap would be left. Runs in the
// browser; no astro: imports.
//
// Thresholds are orientative, not a standard: a mattress the same nominal size as the
// inside of the cot is the ideal; up to MAX_GAP cm of play per dimension is usually
// fine (the practical "two fingers" rule); more leaves a gap where a baby can get
// trapped. A mattress up to TIGHT cm bigger usually still goes in by compressing it.
import type { Size } from "./schemas/product";

export const MAX_GAP = 3;
export const TIGHT = 1;

export interface MattressSize {
  width: number;
  length: number;
  /** Our landing page for this size, if we have one. */
  page?: Size;
  label: string;
}

/** Common mattress sizes in Spain, cm. */
export const standardSizes: MattressSize[] = [
  { width: 60, length: 120, page: "60x120", label: "60 × 120 cm (cuna estándar)" },
  { width: 70, length: 140, page: "70x140", label: "70 × 140 cm (cuna convertible)" },
  { width: 50, length: 80, page: "50x80", label: "50 × 80 cm (minicuna)" },
  { width: 50, length: 90, page: "50x90", label: "50 × 90 cm (cuna de colecho)" },
  { width: 40, length: 80, label: "40 × 80 cm (minicuna)" },
  { width: 45, length: 85, label: "45 × 85 cm (minicuna)" },
  { width: 55, length: 110, label: "55 × 110 cm" },
  { width: 60, length: 100, label: "60 × 100 cm" },
];

export type Verdict = "exacto" | "bien" | "justo";

export interface Fit {
  size: MattressSize;
  /** Inside minus mattress, per dimension (negative = mattress bigger). */
  gapWidth: number;
  gapLength: number;
  verdict: Verdict;
}

export type FitResult =
  | { ok: true; best: Fit; others: Fit[] }
  | { ok: false; reason: "invalid" | "none"; closest?: Fit };

const round = (n: number) => Math.round(n * 10) / 10;

function fitFor(size: MattressSize, width: number, length: number): Fit {
  const gapWidth = round(width - size.width);
  const gapLength = round(length - size.length);
  const worst = Math.max(gapWidth, gapLength);
  const verdict: Verdict = Math.min(gapWidth, gapLength) < 0 ? "justo" : worst <= 1 ? "exacto" : "bien";
  return { size, gapWidth, gapLength, verdict };
}

const fits = (f: Fit) => f.gapWidth >= -TIGHT && f.gapLength >= -TIGHT && f.gapWidth <= MAX_GAP && f.gapLength <= MAX_GAP;
/** Total play; a small negative (tight) counts as a little worse than exact. */
const score = (f: Fit) => Math.abs(f.gapWidth) + Math.abs(f.gapLength);

/**
 * Mattress sizes for a cot whose inside measures a × b cm (either order).
 * Returns the best fit and any other sizes that also fit, or the closest size that
 * doesn't, so the page can say what's wrong.
 */
export function findMattress(a: number, b: number): FitResult {
  if (!Number.isFinite(a) || !Number.isFinite(b) || a < 30 || b < 30 || a > 200 || b > 200) {
    return { ok: false, reason: "invalid" };
  }
  const width = Math.min(a, b);
  const length = Math.max(a, b);
  const all = standardSizes.map((s) => fitFor(s, width, length)).sort((x, y) => score(x) - score(y));
  const ok = all.filter(fits);
  if (ok.length) return { ok: true, best: ok[0]!, others: ok.slice(1) };
  return { ok: false, reason: "none", closest: all[0] };
}
