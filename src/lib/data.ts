// Build-time access to data/. Use from page frontmatter only; pages pass what the
// browser needs as embedded JSON.
import { getCollection } from "astro:content";
import type { AmazonConfig } from "./amazon";
import type { Operator } from "./schemas/operator";
import type { Product } from "./schemas/product";
import type { ChecklistSection } from "./schemas/checklist";

export async function getProducts(): Promise<Product[]> {
  return (await getCollection("products"))
    .map((e) => ({ id: e.id, ...e.data }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "es"));
}

export async function getAmazon(): Promise<AmazonConfig> {
  const entry = (await getCollection("amazon"))[0];
  return entry ? entry.data : { joined: false };
}

/** The site operator, or null while data/operator.yaml has ready: false. */
export async function getOperator(): Promise<Operator | null> {
  const entry = (await getCollection("operator"))[0];
  return entry?.data.ready ? (entry.data as Operator) : null;
}

/** Newborn checklist sections in file order. Fails the build on unknown product ids. */
export async function getChecklist(): Promise<ChecklistSection[]> {
  const ids = new Set((await getProducts()).map((p) => p.id));
  const sections = (await getCollection("checklist")).map((e) => ({ id: e.id, ...e.data }));
  for (const s of sections) {
    for (const i of s.items) {
      if (i.product && !ids.has(i.product)) {
        throw new Error(`data/checklist.yaml: item "${i.id}" links product "${i.product}", which is not in data/products/.`);
      }
    }
  }
  return sections.sort((a, b) => a.order - b.order);
}
