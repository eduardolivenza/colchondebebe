// TOG calculator (/calculadora-tog/): from the room temperature, say whether it is in the recommended
// range and which row of an example manufacturer chart applies. Runs in the browser; no astro: imports.
//
// Sources (read 2026-12-14):
// - Room 16–20 °C: NHS, "Reduce the risk of sudden infant death syndrome (SIDS)"; The Lullaby Trust.
// - Chart: Love to Dream, "What is a TOG rating?" (lovetodream.co.uk). There is no official chart: The
//   Lullaby Trust declines to give one because fabrics differ. The page must say to follow the bag's own
//   chart. Bands overlap (as published), so a temperature can match more than one row.

export const ROOM_MIN = 16;
export const ROOM_MAX = 20;

export interface TogRow {
  /** Inclusive °C bounds; undefined = open-ended. */
  min?: number;
  max?: number;
  tog: string;
  label: string;
}

/** Love to Dream's chart, as published (decimal commas for display). */
export const exampleChart: TogRow[] = [
  { min: 24, max: 27, tog: "0,2", label: "24–27\u00a0°C" },
  { min: 20, max: 24, tog: "1", label: "20–24\u00a0°C" },
  { min: 18, max: 22, tog: "1,5", label: "18–22\u00a0°C" },
  { min: 16, max: 20, tog: "2,5", label: "16–20\u00a0°C" },
  { max: 16, tog: "3,5", label: "Menos de 16\u00a0°C" },
];

export type RoomStatus = "fria" | "ideal" | "calida" | "muy-calida";

export type TogResult =
  | { ok: true; temp: number; status: RoomStatus; rows: TogRow[] }
  | { ok: false; reason: "invalid" };

const inRow = (t: number, r: TogRow) =>
  (r.min === undefined || t >= r.min) && (r.max === undefined || (r.min === undefined ? t < r.max : t <= r.max));

export function togFor(temp: number): TogResult {
  if (!Number.isFinite(temp) || temp < 5 || temp > 40) return { ok: false, reason: "invalid" };
  const t = Math.round(temp * 10) / 10;
  const top = Math.max(...exampleChart.map((r) => r.max ?? -Infinity));
  const status: RoomStatus = t < ROOM_MIN ? "fria" : t <= ROOM_MAX ? "ideal" : t <= top ? "calida" : "muy-calida";
  return { ok: true, temp: t, status, rows: exampleChart.filter((r) => inRow(t, r)) };
}
