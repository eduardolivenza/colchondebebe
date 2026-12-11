import { test } from "node:test";
import assert from "node:assert/strict";
import { findMattress, standardSizes } from "./fit.ts";

test("exact standard cot finds its size, in either order", () => {
  for (const [a, b] of [[60, 120], [120, 60]]) {
    const r = findMattress(a, b);
    assert.ok(r.ok);
    assert.equal(r.best.size.page, "60x120");
    assert.equal(r.best.verdict, "exacto");
    assert.equal(r.best.gapWidth, 0);
  }
});

test("small play is fine, reported per dimension", () => {
  const r = findMattress(62, 122.5);
  assert.ok(r.ok);
  assert.equal(r.best.size.page, "60x120");
  assert.equal(r.best.verdict, "bien");
  assert.equal(r.best.gapWidth, 2);
  assert.equal(r.best.gapLength, 2.5);
});

test("slightly smaller cot is tight but possible", () => {
  const r = findMattress(69.5, 139.5);
  assert.ok(r.ok);
  assert.equal(r.best.size.page, "70x140");
  assert.equal(r.best.verdict, "justo");
});

test("too much gap for every size gives the closest one, not a fit", () => {
  const r = findMattress(65, 130);
  assert.ok(!r.ok);
  assert.equal(r.reason, "none");
  assert.ok(r.closest);
});

test("sizes without a landing page are still found", () => {
  const r = findMattress(45, 85);
  assert.ok(r.ok);
  assert.equal(r.best.size.page, undefined);
  assert.equal(r.best.size.width, 45);
});

test("best fit is the one with least play", () => {
  // 50 × 90 inside: 50 × 90 exact beats 50 × 80 (10 cm short, not a fit anyway).
  const r = findMattress(50, 90);
  assert.ok(r.ok);
  assert.equal(r.best.size.page, "50x90");
});

test("rejects empty or absurd input", () => {
  for (const [a, b] of [[NaN, 120], [0, 0], [10, 120], [60, 400]]) {
    const r = findMattress(a, b);
    assert.ok(!r.ok && r.reason === "invalid");
  }
});

test("every landing-page size is in the standard list", () => {
  const pages = standardSizes.map((s) => s.page).filter(Boolean).sort();
  assert.deepEqual(pages, ["50x80", "50x90", "60x120", "70x140"]);
});
