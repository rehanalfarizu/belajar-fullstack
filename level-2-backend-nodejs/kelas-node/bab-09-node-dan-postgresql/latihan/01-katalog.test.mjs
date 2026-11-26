// Uji otomatis. Jangan diubah. Soal ada di 01-katalog.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { app } from "./01-katalog.mjs";
before(siapkanDatabase);
const api = await jalankan(app);
after(async () => {
  await api.tutup();
  await pool.end();
});
test("semua", async () => {
  const r = await api.get("/buku");
  assert.equal(r.data.length, 12);
  assert.equal(r.data[0].judul, "Anak Semua Bangsa");
  assert.deepEqual(Object.keys(r.data[0]).toSorted(), ["id", "judul", "kategori", "penulis", "stok", "tahun"]);
});
test("kategori", async () => assert.deepEqual((await api.get("/buku?kategori=teknologi")).data.map((b) => b.id), [12, 10, 11]));
test("kategori salah", async () => assert.deepEqual((await api.get("/buku?kategori=komik")).status, 400));
test("injeksi tidak bekerja", async () => assert.equal((await api.get("/buku?kategori=" + encodeURIComponent("x' OR '1'='1"))).status, 400));
test("satu", async () => assert.equal((await api.get("/buku/7")).data.judul, "Sapiens"));
test("tidak ada", async () => assert.deepEqual(await api.get("/buku/99").then((r) => [r.status, r.data]), [404, { error: "Buku tidak ditemukan" }]));
