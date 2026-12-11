// Checks the real data files and the guide registry, so a bad YAML file or a missing
// guide page fails CI before the build.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { productSchema, sizes, type Size } from "./product.ts";
import { guides } from "./guides.ts";

const root = new URL("../../", import.meta.url);
const productDir = new URL("data/products/", root);
const files = readdirSync(productDir).filter((f) => f.endsWith(".yaml"));
const products = files.map((f) => ({ file: f, data: productSchema.parse(parse(readFileSync(new URL(f, productDir), "utf8"))) }));

test("every product file is valid", () => {
  assert.ok(files.length > 0);
  for (const f of files) {
    const r = productSchema.safeParse(parse(readFileSync(new URL(f, productDir), "utf8")));
    assert.ok(r.success, `${f}: ${r.success ? "" : r.error.message}`);
  }
});

test("product ids are URL-safe", () => {
  for (const { file } of products) assert.match(file, /^[a-z0-9-]+\.yaml$/);
});

test("every size offered in the quiz has at least one mattress", () => {
  for (const size of Object.keys(sizes) as Size[]) {
    assert.ok(
      products.some((p) => p.data.category === "colchon" && p.data.sizes.includes(size)),
      `no mattress for ${size}`,
    );
  }
});

test("schema refuses prices, ratings and mattresses without size or material", () => {
  const base = { name: "n", category: "colchon", summary: "s", search: "colchon", sizes: ["60x120"], material: "espuma" };
  assert.ok(productSchema.safeParse(base).success);
  assert.ok(!productSchema.safeParse({ ...base, price: 99 }).success, "price must be rejected (Amazon rules)");
  assert.ok(!productSchema.safeParse({ ...base, rating: 4.5 }).success, "rating must be rejected (Amazon rules)");
  assert.ok(!productSchema.safeParse({ ...base, sizes: [] }).success);
  assert.ok(!productSchema.safeParse({ ...base, material: undefined }).success);
  assert.ok(!productSchema.safeParse({ ...base, asin: "b0short" }).success);
  assert.ok(productSchema.safeParse({ ...base, asin: "B0ABCDEFGH" }).success);
});

test("Amazon config is valid", () => {
  const { amazon } = parse(readFileSync(new URL("data/amazon.yaml", root), "utf8"));
  assert.equal(typeof amazon.joined, "boolean");
  if (amazon.joined) assert.match(amazon.tag, /^[a-z0-9-]+-21$/);
});

test("guide registry and guide pages match", () => {
  const pages = readdirSync(new URL("src/pages/guias/", root))
    .filter((f) => f.endsWith(".astro") && f !== "index.astro")
    .map((f) => f.replace(/\.astro$/, ""))
    .sort();
  assert.deepEqual([...guides.map((g) => g.slug)].sort(), pages);
  for (const g of guides) assert.match(g.updated, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(existsSync(new URL("src/pages/guias/index.astro", root)));
});
