import { test } from "node:test";
import assert from "node:assert/strict";
import { siapkanApi, PETUGAS, SARI, DODI, satu } from "./bantu.mjs";

const api = await siapkanApi();
const hari = await satu("SELECT CURRENT_DATE AS h, CURRENT_DATE + 7 AS j");
const stok = async (id) => (await satu(`SELECT stok FROM buku WHERE id = ${id}`)).stok;
const jumlah = async (sql) => (await satu(`SELECT count(*)::int AS n FROM peminjaman ${sql}`)).n;
const pinjam = (siapa, body) => api.post("/peminjaman", { ...siapa, body });

test("petugas meminjamkan buku ke anggota", async () => {
  const r = await pinjam(PETUGAS, { anggotaId: 6, bukuId: 8 });
  assert.deepEqual([r.status, r.data], [201, { id: 11, anggotaId: 6, bukuId: 8, tanggalPinjam: hari.h, jatuhTempo: hari.j }]);
  assert.equal(await stok(8), 3);
});

test("anggota hanya bisa meminjam untuk dirinya sendiri", async () => {
  const r = await pinjam(SARI, { anggotaId: 2, bukuId: 9 });
  assert.equal(r.status, 201);
  assert.equal(r.data.anggotaId, 1);
});

test("petugas wajib menyebut anggota", async () => {
  assert.equal((await pinjam(PETUGAS, { bukuId: 9 })).status, 400);
});

test("aturan peminjaman", async () => {
  assert.deepEqual((await pinjam(PETUGAS, { anggotaId: 5, bukuId: 2 })).data, { error: "Stok habis" });
  assert.deepEqual((await pinjam(PETUGAS, { anggotaId: 99, bukuId: 1 })).data, { error: "Anggota tidak ditemukan" });
  assert.deepEqual((await pinjam(PETUGAS, { anggotaId: 5, bukuId: 99 })).data, { error: "Buku tidak ditemukan" });
  assert.equal((await pinjam(SARI, { bukuId: 11 })).status, 201);
  const r = await pinjam(SARI, { bukuId: 4 });
  assert.deepEqual([r.status, r.data], [409, { error: "Batas pinjam tercapai" }]);
  assert.equal(await stok(4), 1);
});

test("5 permintaan bersamaan untuk stok 2", async () => {
  const hasil = await Promise.all([2, 3, 4, 5, 6].map((a) => pinjam(PETUGAS, { anggotaId: a, bukuId: 3 })));
  assert.equal(hasil.filter((r) => r.status === 201).length, 2);
  assert.equal(await stok(3), 0);
});

test("daftar: petugas semua, anggota hanya miliknya", async () => {
  const semua = (await api.get("/peminjaman", PETUGAS)).data;
  assert.equal(semua.length, await jumlah(""));
  assert.deepEqual(semua[0], {
    id: 1,
    anggota: { id: 1, nama: "Sari Wulandari" },
    buku: { id: 1, judul: "Laskar Pelangi" },
    tanggalPinjam: "2026-11-02",
    jatuhTempo: "2026-11-09",
    tanggalKembali: "2026-11-08",
    status: "selesai",
  });
  const milikSari = (await api.get("/peminjaman", SARI)).data;
  assert.equal(milikSari.length, await jumlah("WHERE anggota_id = 1"));
  assert.ok(milikSari.every((p) => p.anggota.id === 1));
});

test("filter status", async () => {
  const banyak = async (s) => (await api.get(`/peminjaman?status=${s}`, PETUGAS)).data.length;
  assert.equal(await banyak("selesai"), await jumlah("WHERE tanggal_kembali IS NOT NULL"));
  assert.equal(await banyak("terlambat"), await jumlah("WHERE tanggal_kembali IS NULL AND jatuh_tempo < CURRENT_DATE"));
  assert.equal(await banyak("dipinjam"), await jumlah("WHERE tanggal_kembali IS NULL AND jatuh_tempo >= CURRENT_DATE"));
  assert.equal((await api.get("/peminjaman?status=hilang", PETUGAS)).status, 400);
});

test("detail: data milik orang lain tidak terlihat", async () => {
  assert.equal((await api.get("/peminjaman/2", SARI)).status, 200);
  assert.deepEqual(await api.get("/peminjaman/3", SARI).then((r) => [r.status, r.data]), [404, { error: "Peminjaman tidak ditemukan" }]);
  assert.equal((await api.get("/peminjaman/3", DODI)).status, 200);
  assert.equal((await api.get("/peminjaman/3", PETUGAS)).status, 200);
});

test("pengembalian dan denda", async () => {
  assert.equal((await api.post("/peminjaman/2/kembali", SARI)).status, 403);
  const { telat } = await satu("SELECT GREATEST(CURRENT_DATE - DATE '2026-11-17', 0) AS telat");
  const r = await api.post("/peminjaman/2/kembali", PETUGAS);
  assert.deepEqual([r.status, r.data], [200, { id: 2, tanggalKembali: hari.h, terlambatHari: telat, denda: Math.min(telat * 1000, 20000) }]);
  assert.equal(await stok(7), 3);
  assert.equal((await api.post("/peminjaman/2/kembali", PETUGAS)).status, 409);
  assert.equal((await api.post("/peminjaman/999/kembali", PETUGAS)).status, 404);
});
