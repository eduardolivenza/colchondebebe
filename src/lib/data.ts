// Build-time access to data/. Use from page frontmatter only; pages pass what the
// browser needs as embedded JSON.
import { getCollection } from "astro:content";
import type { AmazonConfig } from "./amazon";
import type { Operator } from "./operator";
import type { Product } from "./product";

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
