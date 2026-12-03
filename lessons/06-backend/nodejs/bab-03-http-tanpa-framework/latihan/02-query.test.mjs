// Uji otomatis. Jangan diubah. Soal ada di 02-query.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buatServer } from "./02-query.mjs";
import { jalankan } from "../../alat/uji-http.mjs";
const api = await jalankan(buatServer());
const id = (r) => r.data.map((b) => b.id);
test("semua", async () => assert.deepEqual(id(await api.get("/buku")), [1, 2, 3]));
test("fiksi", async () => assert.deepEqual(id(await api.get("/buku?kategori=fiksi")), [1, 2]));
test("tersedia", async () => assert.deepEqual(id(await api.get("/buku?tersedia=1")), [1, 3]));
test("gabungan", async () => assert.deepEqual(id(await api.get("/buku?kategori=fiksi&tersedia=1")), [1]));
test("teknologi kosong", async () => assert.deepEqual((await api.get("/buku?kategori=teknologi")).data, []));
test("kategori salah", async () => {
  const r = await api.get("/buku?kategori=komik");
  assert.deepEqual([r.status, r.data], [400, { error: "Kategori tidak dikenal" }]);
});
test.after(() => api.tutup());
