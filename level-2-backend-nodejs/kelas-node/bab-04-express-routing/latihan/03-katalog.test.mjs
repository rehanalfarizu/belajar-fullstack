// Uji otomatis. Jangan diubah. Soal ada di 03-katalog.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app } from "./03-katalog.mjs";
const api = await jalankan(app);
const judul = (r) => r.data.data.map((b) => b.judul);
test("bawaan", async () => {
  const r = await api.get("/buku");
  assert.deepEqual({ ...r.data, data: undefined }, { data: undefined, halaman: 1, per: 5, total: 12, totalHalaman: 3 });
  assert.deepEqual(judul(r), ["Anak Semua Bangsa", "Atomic Habits", "Basis Data", "Bumi Manusia", "Clean Code"]);
});
test("halaman terakhir", async () => assert.deepEqual(judul(await api.get("/buku?halaman=3")), ["Sang Pemimpi", "Sapiens"]));
test("terbaru dulu", async () => {
  const r = await api.get("/buku?urut=-tahun&per=3");
  assert.deepEqual(r.data.data.map((b) => b.tahun), [2018, 2018, 2018]);
  assert.equal(r.data.totalHalaman, 4);
});
test("tahun naik", async () => assert.equal((await api.get("/buku?urut=tahun&per=1")).data.data[0].judul, "Bumi Manusia"));
test("cari penulis", async () => {
  const r = await api.get("/buku?cari=pramoedya");
  assert.deepEqual([r.data.total, judul(r)], [2, ["Anak Semua Bangsa", "Bumi Manusia"]]);
});
test("per maksimal 20", async () => assert.equal((await api.get("/buku?per=50")).data.per, 20));
test("halaman kosong", async () => assert.deepEqual(judul(await api.get("/buku?halaman=9")), []));
test("query salah", async () => {
  for (const q of ["halaman=0", "halaman=abc", "per=1.5", "urut=harga"]) {
    const r = await api.get("/buku?" + q);
    assert.deepEqual([r.status, r.data], [400, { error: "Query tidak valid" }], q);
  }
});
test.after(() => api.tutup());
