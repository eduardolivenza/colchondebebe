import { test } from "node:test";
import assert from "node:assert/strict";
import { togFor } from "./tog.ts";

const togs = (t: number) => {
  const r = togFor(t);
  assert.ok(r.ok);
  return r.rows.map((x) => x.tog);
};

test("recommended range is 16–20 °C, inclusive", () => {
  for (const t of [16, 18, 20]) assert.equal((togFor(t) as { status: string }).status, "ideal");
  assert.equal((togFor(15.9) as { status: string }).status, "fria");
  assert.equal((togFor(20.1) as { status: string }).status, "calida");
});

test("chart rows follow the published bands, including overlaps", () => {
  assert.deepEqual(togs(14), ["3,5"]);
  assert.deepEqual(togs(16), ["2,5"]);
  assert.deepEqual(togs(17), ["2,5"]);
  assert.deepEqual(togs(19), ["1,5", "2,5"]);
  assert.deepEqual(togs(21), ["1", "1,5"]);
  assert.deepEqual(togs(25), ["0,2"]);
});

test("above the chart there is no row and the room is very warm", () => {
  const r = togFor(29);
  assert.ok(r.ok);
  assert.equal(r.status, "muy-calida");
  assert.deepEqual(r.rows, []);
});

test("rejects empty or absurd input", () => {
  for (const t of [NaN, 2, 45]) assert.deepEqual(togFor(t), { ok: false, reason: "invalid" });
});
