// Site operator (data/operator.yaml), shown on the legal notice and privacy pages.
// Required fields follow Spain's LSSI art. 10 (operator established in Spain) and
// Germany's § 5 DDG (site aimed at DE/AT readers). While `ready` is false, the legal
// pages are not built and not linked, so no placeholder is ever published.
import { z } from "astro/zod";

const filled = z.strictObject({
  ready: z.literal(true),
  /** Full legal name of the person (or company name). */
  name: z.string().min(1),
  /** Trade name, if any. */
  businessName: z.string().min(1).optional(),
  /** Postal address where you can be reached (no PO box), one line per entry. */
  address: z.array(z.string().min(1)).min(2),
  email: z.email(),
  /** Spanish tax ID (NIF/NIE), required by LSSI art. 10.1 e). */
  nif: z.string().min(1),
  /** EU VAT number, if you have one (§ 5 Abs. 1 Nr. 6 DDG). */
  vatId: z.string().min(1).optional(),
  /** Commercial or other public register and number, if registered. */
  register: z.string().min(1).optional(),
});

export const operatorSchema = z.discriminatedUnion("ready", [
  z.looseObject({ ready: z.literal(false) }),
  filled,
]);

export type Operator = z.infer<typeof filled>;
