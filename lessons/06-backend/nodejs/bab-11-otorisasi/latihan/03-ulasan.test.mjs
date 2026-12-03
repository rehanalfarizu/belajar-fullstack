// Uji otomatis. Jangan diubah. Soal ada di 03-ulasan.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { readFile } from "node:fs/promises";
import { app } from "./03-ulasan.mjs";
before(async () => {
  await siapkanDatabase();
  await jalankanSql(await readFile(new URL("./ulasan.sql", import.meta.url), "utf8"));
});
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
test("baca terbuka", async () => assert.deepEqual((await api.get("/buku/1/ulasan")).data, [{ id: 1, nama: "Sari Wulandari", nilai: 5, komentar: "Mengharukan" }]));
test("tambah", async () => {
  const r = await api.post("/buku/1/ulasan", { ...DODI, body: { nilai: 4, komentar: "Bagus", anggotaId: 1 } });
  assert.deepEqual([r.status, r.data], [201, { id: 3, bukuId: 1, nilai: 4, komentar: "Bagus" }]);
  assert.deepEqual((await api.get("/buku/1/ulasan")).data.map((u) => u.nama), ["Sari Wulandari", "Dodi Pratama"]);
});
test("aturan tambah", async () => {
  assert.equal((await api.post("/buku/1/ulasan", { ...DODI, body: { nilai: 3 } })).status, 409);
  assert.deepEqual((await api.post("/buku/2/ulasan", { ...PETUGAS, body: { nilai: 3 } })).data, { error: "Hanya anggota yang bisa mengulas" });
  assert.equal((await api.post("/buku/99/ulasan", { ...SARI, body: { nilai: 3 } })).status, 404);
  assert.equal((await api.post("/buku/2/ulasan", { ...SARI, body: { nilai: 6 } })).status, 400);
  assert.equal((await api.post("/buku/2/ulasan", { body: { nilai: 3 } })).status, 401);
});
test("ubah hanya pemilik", async () => {
  const r = await api.patch("/ulasan/1", { ...DODI, body: { nilai: 1 } });
  assert.deepEqual([r.status, r.data], [403, { error: "Bukan ulasan milikmu" }]);
  assert.equal((await api.patch("/ulasan/1", { ...PETUGAS, body: { nilai: 1 } })).status, 403);
  const ok = await api.patch("/ulasan/1", { ...SARI, body: { komentar: "Mengharukan sekali", anggota_id: 2, buku_id: 5 } });
  assert.deepEqual(ok.data, { id: 1, bukuId: 1, nilai: 5, komentar: "Mengharukan sekali" });
  assert.deepEqual(await jalankanSql("SELECT anggota_id, buku_id FROM ulasan WHERE id = 1"), [{ anggota_id: 1, buku_id: 1 }]);
  assert.equal((await api.patch("/ulasan/99", { ...SARI, body: { nilai: 2 } })).status, 404);
});
test("hapus pemilik atau petugas", async () => {
  assert.equal((await api.del("/ulasan/2", SARI)).status, 403);
  assert.equal((await api.del("/ulasan/2", DODI)).status, 204);
  assert.equal((await api.del("/ulasan/1", PETUGAS)).status, 204);
  assert.equal((await api.del("/ulasan/1", PETUGAS)).status, 404);
});
