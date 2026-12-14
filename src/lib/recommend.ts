// Quiz logic (runs in the browser): builds a tailored Amazon.es search and ranks the
// catalogue mattresses for the answers. Deterministic, no API calls.
import type { Feature, Material, Product, Size } from "./schemas/product";

export interface Answers {
  size: Size;
  material: Material | "any";
  priorities: Feature[];
}

const sizeWords: Record<Size, string> = {
  "60x120": "colchon cuna 60x120",
  "70x140": "colchon cuna 70x140",
  "50x80": "colchon minicuna 50x80",
  "50x90": "colchon cuna colecho 50x90",
  moises: "colchon moises",
};
const materialWords: Record<Material, string> = {
  espuma: "espuma",
  viscoelastica: "viscoelastico",
  muelles: "muelles ensacados",
  latex: "latex",
  coco: "fibra de coco",
};
const featureWords: Partial<Record<Feature, string>> = {
  desenfundable: "desenfundable",
  "doble-cara": "doble cara",
  transpirable: "transpirable",
  hipoalergenico: "hipoalergenico",
};

/** At most two priorities go into the search, so Amazon still finds results. */
export function searchQuery(a: Answers): string {
  const parts = [sizeWords[a.size]];
  if (a.material !== "any") parts.push(materialWords[a.material]);
  parts.push(...a.priorities.map((f) => featureWords[f]).filter((w): w is string => !!w).slice(0, 2));
  return parts.join(" ");
}

export interface Ranked {
  product: Product;
  matched: Feature[];
  materialMatch: boolean;
}

/** Mattresses for the chosen size, best match first. */
export function rankMattresses(products: Product[], a: Answers): Ranked[] {
  return products
    .filter((p) => p.category === "colchon" && p.sizes.includes(a.size))
    .map((product) => ({
      product,
      matched: a.priorities.filter((f) => product.features.includes(f)),
      materialMatch: a.material === "any" || product.material === a.material,
    }))
    .sort(
      (x, y) =>
        Number(y.materialMatch) - Number(x.materialMatch) ||
        y.matched.length - x.matched.length ||
        x.product.order - y.product.order,
    );
}

/** Accessories that come in this size (protector, sheets) plus size-independent ones. */
export function accessoriesFor(products: Product[], size: Size): Product[] {
  return products.filter(
    (p) => (p.category === "protector" || p.category === "sabanas" || p.category === "saco") &&
      (p.sizes.length === 0 || p.sizes.includes(size)),
  );
}
