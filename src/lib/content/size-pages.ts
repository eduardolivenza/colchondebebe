// Text for the landing page of each cot size (/colchones/<size>/), aimed at searches
// such as "colchón cuna 60x120". General advice only; no product claims.
import type { Size } from "../schemas/product";
import type { Faq } from "../seo";

export interface SizePage {
  title: string;
  h1: string;
  description: string;
  intro: string[];
  faqs: Faq[];
}

const thickness: Faq = {
  q: "¿Qué grosor debe tener el colchón?",
  a: "El que indique el manual de la cuna. Con el colchón puesto, la barandilla tiene que seguir siendo lo bastante alta para que el bebé no pueda salir; un colchón más grueso de lo indicado reduce esa altura.",
};
const gap: Faq = {
  q: "¿Cómo sé si el colchón encaja bien?",
  a: "Colócalo en la cuna y empújalo hacia un lado: si entre el colchón y el lateral caben más de dos dedos, es demasiado pequeño. No debe quedar ningún hueco donde el bebé pueda meter la cabeza o un brazo.",
};

export const sizePages: Record<Size, SizePage> = {
  "60x120": {
    title: "Colchón de cuna 60x120: tipos y qué comprobar",
    h1: "Colchón de cuna 60 × 120 cm",
    description:
      "Cómo elegir un colchón de cuna 60x120, la medida estándar en España: firmeza, grosor, materiales (espuma, coco, látex, muelles) y funda.",
    intro: [
      "60 × 120 cm es la medida de la cuna estándar en España y la que más modelos de colchón tiene. Sirve desde el nacimiento hasta que el niño pasa a la cama.",
      "Antes de comprar, confirma la medida interior en el manual de tu cuna: algunos modelos «60 × 120» tienen unos centímetros de diferencia.",
    ],
    faqs: [
      thickness,
      gap,
      {
        q: "¿Qué material es mejor para un colchón 60x120?",
        a: "Para un recién nacido lo importante es que sea firme y plano. La espuma es la opción más habitual y económica; la fibra de coco es muy firme y transpirable; el látex es elástico y duradero. Elige el que tenga funda lavable y declare la norma UNE-EN 16890.",
      },
    ],
  },
  "70x140": {
    title: "Colchón de cuna 70x140 para cuna convertible",
    h1: "Colchón de cuna 70 × 140 cm",
    description:
      "Colchón 70x140 para cunas convertibles en cama: cuándo elegir esta medida, firmeza, grosor y materiales.",
    intro: [
      "70 × 140 cm es la medida de muchas cunas convertibles: la cuna se transforma después en una cama infantil y el colchón sigue sirviendo.",
      "Para el recién nacido vale el mismo criterio que en cualquier cuna: firme, plano y ajustado sin huecos.",
    ],
    faqs: [
      {
        q: "¿Sirve un colchón 70x140 desde el nacimiento?",
        a: "Sí, si es firme y encaja en la cuna sin huecos. Algunos tienen una cara más blanda o viscoelástica pensada para más adelante: para el bebé, usa la cara firme.",
      },
      thickness,
      gap,
    ],
  },
  "50x80": {
    title: "Colchón de minicuna 50x80 y otras medidas",
    h1: "Colchón para minicuna",
    description:
      "Colchones para minicuna: por qué la medida varía (50x80, 40x80, 45x85…), cómo medir y qué comprobar.",
    intro: [
      "Las minicunas no tienen una medida estándar: 50 × 80 cm es frecuente, pero también hay de 40 × 80, 45 × 85 y otras.",
      "Lo más seguro es usar el colchón del fabricante de la minicuna o uno con la medida exacta que indique su manual.",
    ],
    faqs: [
      {
        q: "¿Todas las minicunas son de 50x80?",
        a: "No. Cada fabricante usa su propia medida. Mide el interior de la base o búscalo en el manual antes de comprar.",
      },
      gap,
    ],
  },
  "50x90": {
    title: "Colchón para cuna de colecho 50x90",
    h1: "Colchón para cuna de colecho",
    description:
      "Colchón para cuna de colecho (50x90 y otras medidas): cómo acertar con la medida y por qué debe quedar a ras de la cama.",
    intro: [
      "Las cunas de colecho se acoplan a la cama de los padres. Muchas usan colchones de unos 50 × 90 cm, pero la medida depende del modelo.",
      "Antes de comprar, mira el manual: varias marcas, como Chicco o Kinderkraft, piden usar solo su colchón original por seguridad. En ese caso, pide el recambio a la marca.",
      "Además de encajar sin huecos, el colchón debe tener el grosor que indica el fabricante para que la cuna quede bien ajustada a la cama.",
    ],
    faqs: [
      {
        q: "¿Sirve cualquier colchón en una cuna de colecho?",
        a: "No. Los manuales de Chicco Next2Me y Kinderkraft NESTE GROW, por ejemplo, exigen el colchón original. Usa otro solo si el manual de tu cuna lo permite y coinciden medida y grosor.",
      },
      {
        q: "¿Puedo poner un colchón más grueso en la cuna de colecho?",
        a: "No es recomendable: el fabricante calcula la altura del lateral y el ajuste con la cama para el grosor que indica. Usa la medida y el grosor del manual.",
      },
      gap,
    ],
  },
  moises: {
    title: "Colchón para moisés o capazo",
    h1: "Colchón para moisés o capazo",
    description:
      "Colchón para moisés, capazo o cesto: cómo medir formas ovaladas o trapezoidales, por qué debe ser fino y firme y qué no añadir encima.",
    intro: [
      "Moisés, capazos y cestos tienen formas y medidas muy distintas, a menudo ovaladas o trapezoidales.",
      "El colchón debe ser fino, firme y ocupar todo el fondo sin dejar huecos.",
    ],
    faqs: [
      {
        q: "¿Puedo añadir un colchón o cojín extra al moisés?",
        a: "No. Añadir capas blandas hace la superficie menos firme y puede dejar huecos. Usa un único colchón de la medida exacta.",
      },
      {
        q: "¿Cómo mido un moisés ovalado?",
        a: "Mide el largo y el ancho máximos del fondo y compáralos con la medida y la forma del colchón. Si el fabricante del moisés vende su colchón, es la opción más segura.",
      },
    ],
  },
};
