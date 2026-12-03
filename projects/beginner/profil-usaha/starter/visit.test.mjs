import assert from "node:assert/strict";
import test from "node:test";
import { visitStatus } from "./visit.mjs";

test("jam mulai termasuk waktu buka", () => {
  assert.equal(visitStatus(539), "tutup");
  assert.equal(visitStatus(540), "buka");
});

test("jam berakhir termasuk waktu tutup", () => {
  assert.equal(visitStatus(1019), "buka");
  assert.equal(visitStatus(1020), "tutup");
});

test("tipe dan nilai di luar kontrak ditolak", () => {
  for (const value of ["540", -1, 1440, 540.5]) assert.equal(visitStatus(value), "tidak-valid");
});
