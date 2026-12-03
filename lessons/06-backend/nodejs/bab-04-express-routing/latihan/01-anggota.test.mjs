// Uji otomatis. Jangan diubah. Soal ada di 01-anggota.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app } from "./01-anggota.mjs";
const api = await jalankan(app);
test("semua", async () => assert.equal((await api.get("/anggota")).data.length, 2));
test("satu", async () => assert.deepEqual((await api.get("/anggota/22.11.0002")).data, { nim: "22.11.0002", nama: "Dodi Pratama" }));
test("tidak ada", async () => {
  const r = await api.get("/anggota/99.99.9999");
  assert.deepEqual([r.status, r.data], [404, { error: "Anggota tidak ditemukan" }]);
});
test.after(() => api.tutup());
