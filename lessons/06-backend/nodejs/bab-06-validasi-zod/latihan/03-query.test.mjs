// Uji otomatis. Jangan diubah. Soal ada di 03-query.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app } from "./03-query.mjs";
const api = await jalankan(app);
test("bawaan", async () => {
  const r = await api.get("/buku");
  assert.deepEqual([r.data.total, r.data.data.length, r.data.data[0].judul], [12, 5, "Anak Semua Bangsa"]);
});
test("kategori dan tahun", async () => {
  const r = await api.get("/buku?kategori=fiksi&tahunMin=1981&tahunMax=2006");
  assert.deepEqual(r.data.data.map((b) => b.judul), ["Anak Semua Bangsa", "Laskar Pelangi", "Ronggeng Dukuh Paruk", "Sang Pemimpi"]);
});
test("halaman 2", async () => assert.deepEqual((await api.get("/buku?kategori=fiksi&per=4&halaman=2")).data.data.map((b) => b.id), [5, 2]));
test("tahun terbalik", async () => {
  const r = await api.get("/buku?tahunMin=2010&tahunMax=2000");
  assert.deepEqual([r.status, r.data.detail], [400, [{ field: "tahunMin", pesan: "tahunMin tidak boleh lebih besar dari tahunMax" }]]);
});
test("query salah", async () => {
  for (const q of ["per=21", "halaman=0", "kategori=komik", "tahunMin=dua"]) assert.equal((await api.get("/buku?" + q)).status, 400, q);
});
test("detail", async () => {
  assert.equal((await api.get("/buku/7")).data.judul, "Sapiens");
  assert.equal((await api.get("/buku/abc")).status, 400);
  assert.equal((await api.get("/buku/0")).status, 400);
  assert.equal((await api.get("/buku/99")).status, 404);
});
test.after(() => api.tutup());
