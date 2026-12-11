// Schema for data/products/*.yaml (one file per product, file name = id).
// Amazon rules (see docs/AMAZON.md): no prices, no star ratings, no copied images.
// The schema has no field for them, so they cannot slip in.
import { z } from "astro/zod";

export const categories = {
  colchon: "Colchones",
  protector: "Protectores de colchón",
  sabanas: "Sábanas y bajeras",
  saco: "Sacos de dormir",
  cuna: "Cunas y minicunas",
  descanso: "Vigilabebés y descanso",
} as const;
export type Category = keyof typeof categories;

/** Common Spanish cot sizes in cm. "moises" = Moses basket / capazo (sizes vary by model). */
export const sizes = {
  "60x120": { label: "60 × 120 cm", fits: "Cuna estándar" },
  "70x140": { label: "70 × 140 cm", fits: "Cuna convertible en cama" },
  "50x80": { label: "50 × 80 cm", fits: "Minicuna" },
  "50x90": { label: "50 × 90 cm", fits: "Cuna de colecho / minicuna grande" },
  moises: { label: "Moisés o capazo", fits: "Moisés, capazo o cesto (mide el tuyo)" },
} as const;
export type Size = keyof typeof sizes;

export const materials = {
  espuma: "Espuma (poliuretano)",
  viscoelastica: "Espuma con capa viscoelástica",
  muelles: "Muelles ensacados",
  latex: "Látex",
  coco: "Fibra de coco",
} as const;
export type Material = keyof typeof materials;

export const features = {
  desenfundable: "Funda desenfundable y lavable",
  "doble-cara": "Doble cara (invierno / verano)",
  transpirable: "Tejido 3D transpirable",
  hipoalergenico: "Hipoalergénico / antiácaros",
  impermeable: "Impermeable",
  "en-16890": "Indica cumplir la norma UNE-EN 16890",
} as const;
export type Feature = keyof typeof features;

const keys = <T extends Record<string, unknown>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const asin = z.string().regex(/^[A-Z0-9]{10}$/, "an ASIN has 10 capital letters or digits");

export const productSchema = z
  .strictObject({
    name: z.string().min(1),
    category: z.enum(keys(categories)),
    /** One-sentence description in our own words. */
    summary: z.string().min(1),
    /**
     * A specific Amazon.es product, once verified on the listing (add a YAML comment
     * with the check date). Without it, the link is an Amazon search for `search`.
     */
    asin: asin.optional(),
    /** Amazon.es search words, used when there is no ASIN. */
    search: z.string().min(3),
    sizes: z.array(z.enum(keys(sizes))).default([]),
    material: z.enum(keys(materials)).optional(),
    features: z.array(z.enum(keys(features))).default([]),
    /** What to check before buying, in our own words. */
    tips: z.array(z.string().min(1)).default([]),
    /** Lower first on listings. */
    order: z.number().int().default(100),
  })
  .refine((p) => p.category !== "colchon" || (p.sizes.length > 0 && p.material), {
    message: "a mattress (category: colchon) needs sizes and material",
  });

export type Product = z.infer<typeof productSchema> & { id: string };
