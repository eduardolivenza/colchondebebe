// Guide registry: every page in src/pages/guias/ must be listed here so it shows in
// the guide list. `updated` = last time its content and sources were checked.
export const guides = [
  {
    slug: "como-elegir-colchon-bebe",
    title: "Cómo elegir el colchón de tu bebé",
    description: "Medida, firmeza, material, funda y norma de seguridad: lo que importa al elegir un colchón de cuna.",
    updated: "2026-12-11",
  },
  {
    slug: "medidas-colchon-cuna",
    title: "Medidas de colchón de cuna, minicuna y colecho",
    description: "Las medidas habituales en España y cómo medir tu cuna para que el colchón encaje sin huecos.",
    updated: "2026-12-11",
  },
  {
    slug: "sueno-seguro",
    title: "Sueño seguro del recién nacido",
    description: "Boca arriba, colchón firme y cuna despejada: las recomendaciones básicas para dormir al bebé.",
    updated: "2026-12-11",
  },
] as const;
export type GuideSlug = (typeof guides)[number]["slug"];
export const guide = (slug: GuideSlug) => guides.find((g) => g.slug === slug)!;
