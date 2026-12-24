import { test } from "node:test";
import assert from "node:assert/strict";
import { barCots, ownMattressCots } from "./cot-models.ts";

test("every cot model has an https source and is listed once", () => {
  const all = [...barCots, ...ownMattressCots];
  for (const c of all) assert.match(c.source, /^https:\/\//, c.model);
  assert.equal(new Set(all.map((c) => `${c.brand} ${c.model}`)).size, all.length);
});

test("bar cots link to the page of their own size", () => {
  for (const c of barCots) assert.equal(c.size.replace(/ × /, "x"), c.page);
});
