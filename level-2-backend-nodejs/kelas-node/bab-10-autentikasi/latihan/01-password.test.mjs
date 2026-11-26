// Uji otomatis. Jangan diubah. Soal ada di 01-password.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { hashPassword, cocokkanPassword } from "./01-password.mjs";
test("format", async () => {
  const h = await hashPassword("rahasia123");
  assert.match(h, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
  assert.ok(!h.includes("rahasia123"));
});
test("salt acak", async () => assert.notEqual(await hashPassword("sama"), await hashPassword("sama")));
test("cocok dan tidak", async () => {
  const h = await hashPassword("rahasia123");
  assert.equal(await cocokkanPassword("rahasia123", h), true);
  assert.equal(await cocokkanPassword("rahasia124", h), false);
  assert.equal(await cocokkanPassword("", h), false);
});
test("hash dari database latihan", async () => {
  const dariDb = "0f1e2d3c4b5a69788796a5b4c3d2e1f0:458381c259d359f806740cbca1a031079e741cf4695d6f47b25df1702b938829f6cd087a030eb7dae776fcb9279566fac52c296f56cb6815ca43c65169f75436";
  assert.equal(await cocokkanPassword("sari12345", dariDb), true);
});
test("tersimpan rusak", async () => {
  for (const rusak of ["", "abc", "abc:def", ":", undefined, null]) assert.equal(await cocokkanPassword("x", rusak), false, String(rusak));
});
test("async", () => assert.ok(hashPassword("x") instanceof Promise));
