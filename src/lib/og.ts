// Share images (Open Graph, 1200×630 PNG), one per indexable page, made at build time
// by src/pages/og/[...slug].png.ts with resvg and the bundled DejaVu Sans font, so local
// and CI builds look the same. Base.astro uses the page's card, or the home card.
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { getOperator, getProducts } from "./data";
import { guides } from "./content/guides";
import { sizes, type Size } from "./schemas/product";
import { sizePages } from "./content/size-pages";
import { SITE_NAME } from "./content/site";

export interface OgCard {
  /** Page path, e.g. "/" or "/colchones/60x120/". */
  path: string;
  tag: string;
  title: string;
}

let cards: Promise<OgCard[]> | undefined;

export function ogCards(): Promise<OgCard[]> {
  cards ??= (async () => [
    { path: "/", tag: "Buscador", title: "El colchón adecuado para que tu bebé duerma seguro" },
    { path: "/colchones/", tag: "Colchones", title: "Colchones de bebé por medida" },
    ...(Object.keys(sizes) as Size[]).map((s) => ({ path: `/colchones/${s}/`, tag: "Colchones", title: sizePages[s].h1 })),
    { path: "/accesorios/", tag: "Accesorios", title: "Todo para el sueño del recién nacido" },
    { path: "/medidor-cuna/", tag: "Herramienta", title: "Medidor de cuna: qué colchón necesitas" },
    { path: "/calculadora-tog/", tag: "Herramienta", title: "Calculadora de TOG: qué saco según la temperatura" },
    { path: "/guias/", tag: "Guías", title: "Guías sobre el colchón y el sueño del bebé" },
    ...guides.map((g) => ({ path: `/guias/${g.slug}/`, tag: "Guía", title: g.title })),
    ...(await getProducts()).map((p) => ({ path: `/producto/${p.id}/`, tag: "Qué comprobar", title: p.name })),
    { path: "/divulgacion/", tag: "Transparencia", title: "Cómo se financia esta web" },
    ...((await getOperator())
      ? [
          { path: "/aviso-legal/", tag: "Legal", title: "Aviso legal" },
          { path: "/privacidad/", tag: "Legal", title: "Política de privacidad" },
        ]
      : []),
  ])();
  return cards;
}

/** "/" → "index", "/colchones/60x120/" → "colchones/60x120". */
export const ogSlug = (path: string) => path.replace(/^\/|\/$/g, "") || "index";

/** Share image URL path for a page path. Pages without a card fall back to the home card; `pnpm test:site`
 * fails when that happens to any page other than the home page and 404. */
export async function ogImagePath(path: string): Promise<string> {
  const card = (await ogCards()).find((c) => c.path === path);
  return `/og/${ogSlug(card ? card.path : "/")}.png`;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Greedy word wrap by character count (DejaVu Bold 68 px ≈ 38 px per character). */
function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  // Don't leave a short word (e.g. "cm") alone on the last line.
  if (lines.length > 1 && lines.at(-1)!.length <= 4) {
    const last = lines.pop()!;
    const prev = lines.pop()!.split(" ");
    const moved = prev.pop()!;
    lines.push(prev.join(" "), `${moved} ${last}`);
  }
  return lines.filter(Boolean);
}

export function renderOg(card: OgCard): Buffer {
  const lines = wrap(card.title, 28).slice(0, 4);
  const size = lines.length > 3 ? 56 : 64;
  const top = 250 - ((lines.length - 1) * size * 1.15) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fbf8f3"/>
  <circle cx="1110" cy="60" r="170" fill="#dcedf2"/>
  <path d="M1100 40a60 60 0 1 0 55 80 48 48 0 0 1-55-80z" fill="#ffe08a"/>
  <circle cx="1010" cy="60" r="6" fill="#ffe08a"/><circle cx="1170" cy="190" r="4" fill="#ffe08a"/>
  <rect x="0" y="560" width="1200" height="70" fill="#1f6b85"/>
  <rect x="80" y="80" width="${card.tag.length * 17 + 48}" height="52" rx="26" fill="#1f6b85"/>
  <text x="104" y="115" font-family="DejaVu Sans" font-weight="bold" font-size="26" fill="#fff">${esc(card.tag)}</text>
  ${lines.map((l, i) => `<text x="80" y="${top + i * size * 1.15 + size}" font-family="DejaVu Sans" font-weight="bold" font-size="${size}" fill="#23303a">${esc(l)}</text>`).join("\n  ")}
  <text x="80" y="606" font-family="DejaVu Sans" font-weight="bold" font-size="30" fill="#fff">${esc(SITE_NAME)}</text>
  <text x="1120" y="606" text-anchor="end" font-family="DejaVu Sans" font-size="26" fill="#dcedf2">colchondebebe.com</text>
</svg>`;
  const fonts = resolve("src/assets/fonts");
  return new Resvg(svg, {
    font: { fontFiles: [`${fonts}/DejaVuSans.ttf`, `${fonts}/DejaVuSans-Bold.ttf`], loadSystemFonts: false, defaultFontFamily: "DejaVu Sans" },
  })
    .render()
    .asPng();
}
