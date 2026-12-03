import { test } from "node:test";
import assert from "node:assert/strict";
import { siapkanApi, PETUGAS, SARI } from "./bantu.mjs";

const api = await siapkanApi();

test("GET /anggota untuk petugas, dengan jumlah pinjaman aktif", async () => {
  const r = await api.get("/anggota", PETUGAS);
  assert.equal(r.data.length, 6);
  assert.deepEqual(r.data[0], { id: 1, nama: "Sari Wulandari", nim: "22.11.0001", prodi: "Informatika", pinjamanAktif: 1 });
  assert.equal(r.data[5].pinjamanAktif, 0);
});

test("anggota tidak boleh melihat daftar anggota", async () => {
  assert.equal((await api.get("/anggota", SARI)).status, 403);
  assert.equal((await api.get("/anggota")).status, 401);
});

test("POST /anggota", async () => {
  const baru = { nama: "Fajar Nugroho", nim: "24.11.0007", prodi: "Informatika" };
  const r = await api.post("/anggota", { ...PETUGAS, body: baru });
  assert.deepEqual([r.status, r.data], [201, { id: 7, ...baru }]);
  const ganda = await api.post("/anggota", { ...PETUGAS, body: { ...baru, nama: "Fajar Lain" } });
  assert.deepEqual([ganda.status, ganda.data], [409, { error: "NIM sudah terdaftar" }]);
  assert.equal((await api.post("/anggota", { ...PETUGAS, body: { ...baru, nim: "247" } })).status, 400);
});
