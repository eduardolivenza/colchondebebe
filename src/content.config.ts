import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { file, glob } from "astro/loaders";
import { productSchema } from "./lib/schemas/product";
import { operatorSchema } from "./lib/schemas/operator";
import { checklistSectionSchema } from "./lib/schemas/checklist";

// Data lives outside src/ in data/ (data separate from code):
// - data/products/*.yaml: one file per product (file name = id)
// - data/amazon.yaml: Amazon Afiliados tag
// - data/operator.yaml: site operator for the legal pages
// - data/checklist.yaml: newborn checklist
const products = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./data/products" }),
  schema: productSchema,
});

const amazon = defineCollection({
  loader: file("./data/amazon.yaml"),
  schema: z
    .strictObject({ joined: z.boolean(), tag: z.string().regex(/^([a-z0-9-]+-21)?$/, "tag looks like name-21") })
    .refine((a) => !a.joined || a.tag, { message: "tag is required once joined" }),
});

const operator = defineCollection({
  loader: file("./data/operator.yaml"),
  schema: operatorSchema,
});

const checklist = defineCollection({
  loader: file("./data/checklist.yaml"),
  schema: checklistSectionSchema,
});

export const collections = { products, amazon, operator, checklist };
