// Uji otomatis. Jangan diubah. Soal ada di 03-pinjam.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { app } from "./03-pinjam.mjs";
before(siapkanDatabase);
const api = await jalankan(app);
after(async () => {
  await api.tutup();
  await pool.end();
});
const stok = async (id) => (await jalankanSql(`SELECT stok FROM buku WHERE id = ${id}`))[0].stok;
const hariIni = (await jalankanSql("SELECT CURRENT_DATE AS h, CURRENT_DATE + 7 AS j"))[0];
const pinjam = (anggotaId, bukuId) => api.post("/peminjaman", { body: { anggotaId, bukuId } });
test("pinjam berhasil", async () => {
  const r = await pinjam(6, 8);
  assert.equal(r.status, 201);
  assert.deepEqual(r.data, { id: 11, anggotaId: 6, bukuId: 8, tanggalPinjam: hariIni.h, jatuhTempo: hariIni.j });
  assert.equal(await stok(8), 3);
});
test("tidak ditemukan", async () => {
  assert.deepEqual((await pinjam(99, 1)).data, { error: "Anggota tidak ditemukan" });
  assert.deepEqual((await pinjam(1, 99)).data, { error: "Buku tidak ditemukan" });
  assert.equal((await pinjam(99, 1)).status, 404);
});
test("stok habis", async () => {
  const r = await pinjam(6, 2);
  assert.deepEqual([r.status, r.data], [409, { error: "Stok habis" }]);
  assert.equal(await stok(2), 0);
});
test("data tidak valid", async () => assert.equal((await api.post("/peminjaman", { body: { anggotaId: "satu" } })).status, 400));
test("batas 3 pinjaman", async () => {
  assert.equal((await pinjam(1, 11)).status, 201);
  assert.equal((await pinjam(1, 5)).status, 201);
  const sebelum = await stok(4);
  const r = await pinjam(1, 4);
  assert.deepEqual([r.status, r.data], [409, { error: "Batas pinjam tercapai" }]);
  assert.equal(await stok(4), sebelum, "stok tidak berubah");
});
test("kembali", async () => {
  const r = await api.post("/peminjaman/2/kembali");
  assert.equal(r.status, 200);
  assert.equal(r.data.id, 2);
  assert.equal(r.data.tanggalKembali, hariIni.h);
  assert.equal(typeof r.data.terlambatHari, "number");
  assert.equal(await stok(7), 3);
  const lagi = await api.post("/peminjaman/2/kembali");
  assert.deepEqual([lagi.status, lagi.data], [409, { error: "Sudah dikembalikan" }]);
  assert.equal(await stok(7), 3);
  assert.equal((await api.post("/peminjaman/999/kembali")).status, 404);
});
test("5 permintaan bersamaan, stok 2", async () => {
  const hasil = await Promise.all([2, 3, 4, 5, 6].map((a) => pinjam(a, 3)));
  assert.equal(hasil.filter((r) => r.status === 201).length, 2);
  assert.equal(hasil.filter((r) => r.status === 409).length, 3);
  assert.equal(await stok(3), 0);
});
