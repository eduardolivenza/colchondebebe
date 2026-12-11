// Schema for data/checklist.yaml: the newborn checklist (/guias/lista-recien-nacido/).
// Each item links to a catalogue entry (product), an Amazon search (search) or one of
// our pages (page), or to nothing. Never link infant formula (its advertising is
// restricted in Spain) or medicines.
import { z } from "astro/zod";

const item = z
  .strictObject({
    /** Stable id, used to remember ticked boxes in the browser. */
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(1),
    /** Orientative quantity, e.g. "6–8". */
    qty: z.string().min(1).optional(),
    note: z.string().min(1).optional(),
    optional: z.boolean().default(false),
    product: z.string().min(1).optional(),
    search: z.string().min(3).optional(),
    page: z.string().regex(/^\/[a-z0-9/-]*\/$/, "internal path like /colchones/").optional(),
  })
  .refine((i) => [i.product, i.search, i.page].filter(Boolean).length <= 1, {
    message: "use at most one of product, search, page",
  });

export const checklistSectionSchema = z.strictObject({
  title: z.string().min(1),
  /** Page order (the loader doesn't keep file order). */
  order: z.number().int(),
  intro: z.string().min(1).optional(),
  items: z.array(item).min(1),
});

export type ChecklistSection = z.infer<typeof checklistSectionSchema> & { id: string };
export type ChecklistItem = ChecklistSection["items"][number];
