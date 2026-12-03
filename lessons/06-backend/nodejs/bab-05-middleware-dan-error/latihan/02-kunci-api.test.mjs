// Uji otomatis. Jangan diubah. Soal ada di 02-kunci-api.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app } from "./02-kunci-api.mjs";
const api = await jalankan(app);
const kunci = { headers: { "x-api-key": "kunci-latihan" } };
test("katalog terbuka", async () => assert.equal((await api.get("/katalog")).status, 200));
test("admin tanpa kunci", async () => {
  const r = await api.get("/admin/statistik");
  assert.deepEqual([r.status, r.data], [401, { error: "Kunci API salah" }]);
});
test("admin kunci salah", async () => assert.equal((await api.get("/admin/statistik", { headers: { "x-api-key": "tebak" } })).status, 401));
test("admin kunci benar", async () => assert.deepEqual((await api.get("/admin/statistik", kunci)).data, { buku: 12, anggota: 6 }));
test.after(() => api.tutup());
