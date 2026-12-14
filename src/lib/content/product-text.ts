// Extra text for the product pages (/producto/<id>/), built from each entry's size, material and
// features so every page says something specific without inventing product claims. General advice
// only, consistent with the guides and their sources (Comunidad de Madrid for the 3 cm gap, NHS for a
// firm, flat, clear cot). No browser use; no astro: imports, so unit tests can check it.
import { materials, sizes, type Feature, type Material, type Product } from "../schemas/product.ts";

/** Same wording as the material table in /guias/como-elegir-colchon-bebe/. */
export const materialNotes: Record<Material, { good: string; watch: string }> = {
  espuma: {
    good: "Es ligero, firme y el material más común y económico.",
    watch: "Mira la densidad que declara el fabricante: las espumas muy ligeras se deforman antes.",
  },
  viscoelastica: {
    good: "Combina una base de espuma con una capa viscoelástica que se adapta al cuerpo.",
    watch: "Para el recién nacido usa la cara firme: la viscoelástica es más blanda y está pensada para más adelante.",
  },
  muelles: {
    good: "Los muelles ensacados dejan pasar el aire y ventilan bien.",
    watch: "Pesa más que la espuma y no debe ceder en los bordes: comprueba que estos se mantengan firmes.",
  },
  latex: {
    good: "Es elástico, duradero y transpirable.",
    watch: "No es buena opción si en casa hay alergia al látex.",
  },
  coco: {
    good: "La fibra de coco es muy firme y transpirable.",
    watch: "Suele ser más caro y a veces va combinado con látex: revisa la composición en la ficha.",
  },
};

export const featureNotes: Record<Feature, string> = {
  desenfundable: "La funda se quita para lavarla. Mira en la etiqueta a qué temperatura se puede lavar.",
  "doble-cara":
    "Tiene dos caras distintas (por ejemplo, una más fresca para el verano). Para el recién nacido, usa siempre la cara más firme.",
  transpirable: "El tejido (por ejemplo, tejido 3D) deja pasar el aire para que el colchón no acumule calor ni humedad.",
  hipoalergenico: "Indica materiales que acumulan menos ácaros y alérgenos; revisa en la ficha qué significa en cada caso.",
  impermeable: "Repele los líquidos. Mejor si además es transpirable, para que no dé calor.",
  "en-16890": "El fabricante declara cumplir la norma europea de colchones de cuna (UNE-EN 16890). Búscalo en la ficha o la etiqueta.",
};

const MAX = 155;

/** Meta description: the summary plus what the page offers, as long as it fits in 155 characters. */
export function productDescription(p: Product): string {
  const size = p.sizes[0] ? sizes[p.sizes[0]].label : undefined;
  const sized = size && !size.startsWith("Medida") ? `Medida ${size}` : undefined;
  const extras =
    p.category === "colchon"
      ? [
          ...(sized && p.material ? [`${sized}, ${materials[p.material].toLowerCase()} y qué comprobar antes de comprar.`] : []),
          ...(sized ? [`${sized}: cómo acertar y qué comprobar antes de comprar.`] : []),
          "Cómo acertar con la medida y qué comprobar antes de comprar.",
          "Qué comprobar antes de comprar.",
        ]
      : ["Qué comprobar antes de comprar y opciones en Amazon.es.", "Qué comprobar antes de comprar."];
  for (const extra of extras) {
    const d = `${p.summary} ${extra}`;
    if (d.length <= MAX) return d;
  }
  return p.summary;
}
