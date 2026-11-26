// Uji otomatis. Jangan diubah. Soal ada di 01-skema-anggota.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { skemaAnggota } from "./01-skema-anggota.mjs";
const benar = { nama: " Sari ", nim: "22.11.0001", prodi: "Informatika" };
const pesan = (d) => skemaAnggota.safeParse(d).error?.issues.map((m) => m.message) ?? [];
test("benar dan di-trim", () => assert.deepEqual(skemaAnggota.parse({ ...benar, peran: "admin" }), { nama: "Sari", nim: "22.11.0001", prodi: "Informatika" }));
test("nama pendek", () => assert.deepEqual(pesan({ ...benar, nama: "  Al " }), ["nama minimal 3 huruf"]));
test("nim salah", () => {
  for (const nim of ["2211.0001", "22.11.001", "ab.cd.efgh", "22.11.00011"]) assert.deepEqual(pesan({ ...benar, nim }), ["format NIM salah"], nim);
});
test("prodi salah", () => assert.equal(skemaAnggota.safeParse({ ...benar, prodi: "Hukum" }).success, false));
test("email", () => {
  assert.equal(skemaAnggota.safeParse({ ...benar, email: "sari@amikom.ac.id" }).success, true);
  assert.equal(skemaAnggota.safeParse({ ...benar, email: "sari" }).success, false);
});
