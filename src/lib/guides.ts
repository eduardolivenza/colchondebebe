// Guide registry: every page in src/pages/guias/ must be listed here so it shows in
// the guide list. `published` = first publication, `updated` = last time its content
// and sources were checked.
export const guides = [
  {
    slug: "lista-recien-nacido",
    title: "Lista del recién nacido: todo lo que necesitas",
    description: "Lista para marcar con lo imprescindible para la llegada del bebé: dormir, paseo, pañal, baño, ropa y alimentación, con cantidades orientativas.",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    slug: "como-elegir-colchon-bebe",
    title: "Cómo elegir el colchón de tu bebé",
    description: "Medida, firmeza, material, funda y norma de seguridad: lo que importa al elegir un colchón de cuna.",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    slug: "medidas-colchon-cuna",
    title: "Medidas de colchón de cuna, minicuna y colecho",
    description: "Las medidas habituales en España y cómo medir tu cuna para que el colchón encaje sin huecos.",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    slug: "sueno-seguro",
    title: "Sueño seguro del recién nacido",
    description: "Boca arriba, colchón firme y cuna despejada: las recomendaciones básicas para dormir al bebé.",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    slug: "saco-de-dormir-tog",
    title: "Saco de dormir para bebé: qué TOG elegir",
    description: "Qué significa el TOG de un saco de dormir, qué grosor usar según la temperatura de la habitación y cómo elegir la talla.",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
] as const;
export type GuideSlug = (typeof guides)[number]["slug"];
export const guide = (slug: GuideSlug) => guides.find((g) => g.slug === slug)!;
