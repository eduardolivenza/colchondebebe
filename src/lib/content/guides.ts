// Guide registry: every page in src/pages/guias/ must be listed here so it shows in
// the guide list. `published` = first publication, `updated` = last time its content
// and sources were checked.
/** Groups on /guias/, in this order. */
export const guideTopics = {
  colchon: { title: "Elegir el colchón", intro: "Qué medida buscar, cómo medir la cuna y qué comprobar antes de comprar." },
  sueno: { title: "Dormir seguro", intro: "Postura, cuna despejada y temperatura: lo básico para cada siesta y cada noche." },
  llegada: { title: "Preparar la llegada", intro: "Lo que necesitas tener listo antes de que nazca el bebé." },
} as const;
export type GuideTopic = keyof typeof guideTopics;

interface GuideEntry {
  slug: string;
  topic: GuideTopic;
  title: string;
  description: string;
  published: string;
  updated: string;
}

export const guides = [
  {
    slug: "lista-recien-nacido",
    topic: "llegada",
    title: "Lista del recién nacido: todo lo que necesitas",
    description: "Lista para marcar con lo imprescindible para la llegada del bebé: dormir, paseo, pañal, baño, ropa y alimentación, con cantidades orientativas.",
    published: "2026-12-11",
    updated: "2026-12-14",
  },
  {
    slug: "como-elegir-colchon-bebe",
    topic: "colchon",
    title: "Cómo elegir el colchón de tu bebé",
    description: "Medida, firmeza, material, funda y norma de seguridad: lo que importa al elegir el colchón de cuna de tu bebé, paso a paso y con fuentes.",
    published: "2026-12-11",
    updated: "2026-12-14",
  },
  {
    slug: "medidas-colchon-cuna",
    topic: "colchon",
    title: "Medidas de colchón de cuna, minicuna y colecho",
    description: "Medidas habituales de colchón de cuna, minicuna y colecho en España, y cómo medir la cuna para que el colchón encaje sin huecos.",
    published: "2026-12-11",
    updated: "2026-12-14",
  },
  {
    slug: "medida-colchon-por-modelo-cuna",
    topic: "colchon",
    title: "Medida del colchón según tu cuna: marca y modelo",
    description: "Qué medida de colchón lleva tu cuna IKEA, Micuna, Stokke, Chicco, Kinderkraft o Lionelo, según el fabricante, y cuándo usar solo el original.",
    published: "2026-12-24",
    updated: "2026-12-24",
  },
  {
    slug: "sueno-seguro",
    topic: "sueno",
    title: "Sueño seguro del recién nacido",
    description: "Boca arriba, colchón firme y cuna despejada: las recomendaciones básicas para que el recién nacido duerma de forma segura.",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    slug: "chichoneras-cuna",
    topic: "sueno",
    title: "Chichoneras: por qué no ponerlas en la cuna",
    description: "Por qué los pediatras desaconsejan las chichoneras y protectores de cuna, qué pasa con los de rejilla y qué poner en la cuna en su lugar.",
    published: "2026-12-14",
    updated: "2026-12-14",
  },
  {
    slug: "saco-de-dormir-tog",
    topic: "sueno",
    title: "Saco de dormir para bebé: qué TOG elegir",
    description: "Qué significa el TOG de un saco de dormir, qué grosor usar según la temperatura de la habitación y cómo elegir la talla.",
    published: "2026-12-11",
    updated: "2026-12-14",
  },
] as const satisfies readonly GuideEntry[];
export type GuideSlug = (typeof guides)[number]["slug"];
export const guide = (slug: GuideSlug) => guides.find((g) => g.slug === slug)!;
