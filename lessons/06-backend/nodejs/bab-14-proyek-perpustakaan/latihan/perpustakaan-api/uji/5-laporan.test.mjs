import { test } from "node:test";
import assert from "node:assert/strict";
import { siapkanApi, PETUGAS, SARI, satu } from "./bantu.mjs";

const api = await siapkanApi();

test("ringkasan untuk petugas", async () => {
  const { n } = await satu("SELECT count(*)::int AS n FROM peminjaman WHERE tanggal_kembali IS NULL AND jatuh_tempo < CURRENT_DATE");
  const r = await api.get("/laporan/ringkasan", PETUGAS);
  assert.deepEqual(r.data, { judul: 12, stok: 19, dipinjam: 5, terlambat: n, anggota: 6 });
});

test("hanya petugas", async () => {
  assert.equal((await api.get("/laporan/ringkasan", SARI)).status, 403);
  assert.equal((await api.get("/laporan/ringkasan")).status, 401);
});
