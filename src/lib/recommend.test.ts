import { test } from "node:test";
import assert from "node:assert/strict";
import { accessoriesFor, rankMattresses, searchQuery, type Answers } from "./recommend.ts";
import type { Product } from "./schemas/product.ts";

const p = (id: string, over: Partial<Product>): Product => ({
  id,
  name: id,
  category: "colchon",
  summary: "s",
  search: "x",
  sizes: ["60x120"],
  material: "espuma",
  features: [],
  tips: [],
  order: 100,
  ...over,
});

const catalogue: Product[] = [
  p("foam", { order: 1, features: ["desenfundable"] }),
  p("foam-two-sided", { order: 2, features: ["desenfundable", "doble-cara"] }),
  p("coco", { order: 3, material: "coco", features: ["transpirable"] }),
  p("big", { sizes: ["70x140"] }),
  p("protector", { category: "protector", material: undefined, sizes: ["60x120", "70x140"] }),
  p("sheets-small", { category: "sabanas", material: undefined, sizes: ["50x80"] }),
  p("sleeping-bag", { category: "saco", material: undefined, sizes: [] }),
  p("monitor", { category: "descanso", material: undefined, sizes: [] }),
];

const answers = (over: Partial<Answers> = {}): Answers => ({ size: "60x120", material: "any", priorities: [], ...over });

test("search query: size words only", () => {
  assert.equal(searchQuery(answers()), "colchon cuna 60x120");
  assert.equal(searchQuery(answers({ size: "50x90" })), "colchon cuna colecho 50x90");
});

test("search query: material and at most two priorities", () => {
  const q = searchQuery(answers({ material: "coco", priorities: ["desenfundable", "doble-cara", "transpirable"] }));
  assert.equal(q, "colchon cuna 60x120 fibra de coco desenfundable doble cara");
});

test("search query skips priorities without search words", () => {
  assert.equal(searchQuery(answers({ priorities: ["en-16890", "transpirable"] })), "colchon cuna 60x120 transpirable");
});

test("ranking keeps only mattresses of the chosen size", () => {
  const ids = rankMattresses(catalogue, answers({ size: "70x140" })).map((r) => r.product.id);
  assert.deepEqual(ids, ["big"]);
});

test("ranking: material match first, then most matched priorities, then order", () => {
  const r = rankMattresses(catalogue, answers({ material: "coco", priorities: ["desenfundable", "doble-cara"] }));
  assert.deepEqual(r.map((x) => x.product.id), ["coco", "foam-two-sided", "foam"]);
  assert.deepEqual(r[1]!.matched, ["desenfundable", "doble-cara"]);
  assert.equal(r[0]!.materialMatch, true);
  assert.equal(r[1]!.materialMatch, false);
});

test("ranking with any material falls back to catalogue order", () => {
  assert.deepEqual(rankMattresses(catalogue, answers()).map((x) => x.product.id), ["foam", "foam-two-sided", "coco"]);
});

test("accessories: matching size or size-independent, never mattresses or other categories", () => {
  assert.deepEqual(accessoriesFor(catalogue, "60x120").map((x) => x.id), ["protector", "sleeping-bag"]);
  assert.deepEqual(accessoriesFor(catalogue, "50x80").map((x) => x.id), ["sheets-small", "sleeping-bag"]);
});
