// Uji otomatis. Jangan diubah. Soal ada di 02-peminjaman.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { app } from "./02-peminjaman.mjs";
before(siapkanDatabase);
const api = await jalankan(app);
after(async () => {
  await api.tutup();
  await pool.end();
});
const RAHASIA = process.env.JWT_SECRET;
const kuki = (id, peran, opsi = { expiresIn: "1h" }) => ({ headers: { cookie: `token=${jwt.sign({ sub: String(id), peran }, RAHASIA, opsi)}` } });
const PETUGAS = kuki(1, "petugas");
const SARI = kuki(2, "anggota");
const DODI = kuki(3, "anggota");
test("petugas melihat semua", async () => {
  const r = await api.get("/peminjaman", PETUGAS);
  assert.equal(r.data.length, 10);
  assert.deepEqual(r.data[0], { id: 1, anggota: "Sari Wulandari", judul: "Laskar Pelangi", tanggalPinjam: "2026-11-02", jatuhTempo: "2026-11-09", tanggalKembali: "2026-11-08" });
});
test("anggota hanya miliknya", async () => {
  assert.deepEqual((await api.get("/peminjaman", SARI)).data.map((p) => p.id), [1, 2, 10]);
  assert.deepEqual((await api.get("/peminjaman", DODI)).data.map((p) => p.id), [3, 4]);
});
test("IDOR ditutup", async () => {
  assert.equal((await api.get("/peminjaman/2", SARI)).data.judul, "Sapiens");
  const r = await api.get("/peminjaman/3", SARI);
  assert.deepEqual([r.status, r.data], [404, { error: "Peminjaman tidak ditemukan" }]);
  assert.equal((await api.get("/peminjaman/3", PETUGAS)).status, 200);
});
test("petugas tanpa anggotaId tetap melihat semua, akun lain kosong", async () => {
  await jalankanSql("INSERT INTO pengguna (email, nama, hash_password) VALUES ('x@y.z', 'Tamu', '-')");
  assert.deepEqual((await api.get("/peminjaman", kuki(4, "anggota"))).data, []);
});
test("kembali hanya petugas", async () => {
  const a = await api.post("/peminjaman/2/kembali", SARI);
  assert.deepEqual([a.status, a.data], [403, { error: "Tidak punya akses" }]);
  const b = await api.post("/peminjaman/2/kembali", PETUGAS);
  assert.equal(b.status, 200);
  assert.equal(b.data.id, 2);
  assert.match(b.data.tanggalKembali, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal((await api.post("/peminjaman/2/kembali", PETUGAS)).status, 409);
  assert.equal((await api.post("/peminjaman/99/kembali", PETUGAS)).status, 404);
});
test("belum login", async () => assert.equal((await api.get("/peminjaman")).status, 401));
