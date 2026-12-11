import { test } from "node:test";
import assert from "node:assert/strict";
import { amazonUrl } from "./amazon.ts";

const joined = { joined: true, tag: "mytag-21" };

test("links a product page by ASIN, with the tag", () => {
  assert.equal(amazonUrl({ asin: "B000000000" }, joined), "https://www.amazon.es/dp/B000000000?tag=mytag-21");
});

test("ASIN wins over search words", () => {
  assert.equal(amazonUrl({ asin: "B000000000", search: "colchon" }, joined), "https://www.amazon.es/dp/B000000000?tag=mytag-21");
});

test("links an encoded search when there is no ASIN", () => {
  const u = new URL(amazonUrl({ search: "colchón cuna 60x120 & más" }, joined));
  assert.equal(u.origin + u.pathname, "https://www.amazon.es/s");
  assert.equal(u.searchParams.get("k"), "colchón cuna 60x120 & más");
  assert.equal(u.searchParams.get("tag"), "mytag-21");
});

test("adds no tag until the account is joined", () => {
  assert.equal(amazonUrl({ asin: "B000000000" }, { joined: false, tag: "mytag-21" }), "https://www.amazon.es/dp/B000000000");
  assert.equal(amazonUrl({ asin: "B000000000" }, { joined: true, tag: "" }), "https://www.amazon.es/dp/B000000000");
});
