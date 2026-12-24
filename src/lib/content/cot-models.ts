// Mattress size per cot model, for /guias/medida-colchon-por-modelo-cuna/. Only figures and warnings read
// on the manufacturer's own page, catalogue or manual (`source`, read on 2026-12-24). No size = the
// manufacturer's text we could read doesn't give one: never fill it from shops, they contradict each other.
import type { Size } from "../schemas/product";

export interface CotModel {
  brand: string;
  model: string;
  /** Mattress size in cm, as the manufacturer gives it. */
  size?: string;
  note: string;
  source: string;
}

/** Bar cots: the mattress is bought separately, so they link to our page for that size. */
export const barCots: (CotModel & { size: string; page: Extract<Size, "60x120" | "70x140"> })[] = [
  {
    brand: "IKEA",
    model: "SNIGLAR, GULLIVER, SUNDVIK, SMÅGÖRA, MYLLRA y ÄLSKVÄRD",
    size: "60 × 120",
    page: "60x120",
    note: "IKEA pide usar una cuna y un colchón del mismo tamaño.",
    source: "https://www.ikea.com/es/es/cat/cunas-minicunas-45781/",
  },
  {
    brand: "Micuna",
    model: "Cunas de 120 × 60",
    size: "60 × 120",
    page: "60x120",
    note: "Los colchones de Micuna para estas cunas miden 57 × 116 cm.",
    source: "https://www.bebecenter.es/bebecenter/catalogos/Micuna2024.pdf",
  },
  {
    brand: "Micuna",
    model: "Big Martha, Big Nature, Big Trevi y Bed Swing",
    size: "70 × 140",
    page: "70x140",
    note: "El colchón de Micuna para estas cunas mide 67 × 137 cm.",
    source: "https://www.bebecenter.es/bebecenter/catalogos/Micuna2024.pdf",
  },
];

/** Co-sleepers, mini cots and oval cots: no link to generic mattresses, on purpose (see DECISIONS). */
export const ownMattressCots: CotModel[] = [
  {
    brand: "Chicco",
    model: "Next2Me Dream",
    note: "El manual exige el colchón incluido o un recambio aprobado por Artsana (Chicco).",
    source: "https://www.mediaexpert.pl/products/files/63/6390494/instrukcja-obslugi-CHICCO-Next2Me-Dream.pdf",
  },
  {
    brand: "Chicco",
    model: "Next2Me Pop Up",
    note: "El manual exige el colchón incluido o un recambio aprobado por Artsana (Chicco).",
    source: "https://www.mediaexpert.pl/products/files/63/6390490/Instrukcja-obslugi-lozeczko-dzieciece-Chicco-Next2Me-Pop-Up-Szary.pdf",
  },
  {
    brand: "Chicco",
    model: "Next2Me Essential",
    note: "El manual exige el colchón que se vende con la cuna o un recambio aprobado.",
    source: "https://cdn.shopify.com/s/files/1/0504/6969/9754/files/08087042670000_Instruction_manualNext2Me_Essential.pdf",
  },
  {
    brand: "Jané",
    model: "Baby Side",
    note: "Jané recomienda usar solo el colchón incluido: la cuna está homologada con sus componentes.",
    source: "https://janeworld.com/products/cuna-colecho-baby-side-square",
  },
  {
    brand: "Kinderkraft",
    model: "NESTE GROW",
    size: "52 × 93,5",
    note: "El manual exige el colchón vendido con la cuna. Grosor máximo: 2,5 cm.",
    source: "https://kinderkraft.pl/media/wysiwyg/manual/Kinderkraft-NESTE-GROW-manual.pdf",
  },
  {
    brand: "Kinderkraft",
    model: "NESTEE UP 2",
    size: "46 × 81",
    note: "Colchón incluido.",
    source: "https://kinderkraft.com/en-gb/products/nestee-up-2",
  },
  {
    brand: "Lionelo",
    model: "Leonie Plus",
    size: "49 × 82,5",
    note: "Colchón incluido.",
    source: "https://lionelo.com/es-es/products/leonie-plus-beige-taupe-cuna-colecho",
  },
  {
    brand: "Lionelo",
    model: "Luna Close&Cosy",
    size: "50,5 × 84,5",
    note: "Consulta su manual antes de cambiar el colchón.",
    source: "https://lionelo.com/es-es/products/lionelo-luna-close-and-cosy-2-w-1-cuna-colecho",
  },
  {
    brand: "Tutti Bambini",
    model: "CoZee",
    size: "52 × 83",
    note: "La marca vende el recambio; en modelos anteriores a enero de 2021 no encaja del todo.",
    source: "https://www.tuttibambini.com/products/cozee-bedside-crib-mattress",
  },
  {
    brand: "Snüz",
    model: "SnuzPod3, SnuzPod5 y SnuzPod Studio",
    size: "44 × 80",
    note: "La marca vende el recambio.",
    source: "https://www.snuz.co.uk/products/snuzpod4-crib-mattress",
  },
  {
    brand: "Snüz",
    model: "SnuzPod4",
    size: "40 × 75,5",
    note: "La marca vende el recambio.",
    source: "https://www.snuz.co.uk/products/snuzpod4-crib-mattress",
  },
  {
    brand: "Stokke",
    model: "Sleepi Mini (desde septiembre de 2022)",
    size: "59 × 76,4",
    note: "Ovalado. En el modelo anterior: 58 × 75 cm.",
    source: "https://www.stokke.com/GBR/en-gb/customer-service/faq/faq-sleepi-mattress-and-textiles/faq-sleepi-mattress-and-textiles-q-05.html",
  },
  {
    brand: "Stokke",
    model: "Sleepi Bed (desde septiembre de 2022)",
    size: "70 × 136",
    note: "Ovalado. En el modelo anterior: 70 × 122 cm.",
    source: "https://www.stokke.com/GBR/en-gb/customer-service/faq/faq-sleepi-mattress-and-textiles/faq-sleepi-mattress-and-textiles-q-05.html",
  },
];
