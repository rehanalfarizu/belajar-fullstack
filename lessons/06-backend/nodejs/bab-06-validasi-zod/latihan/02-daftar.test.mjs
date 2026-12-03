// Uji otomatis. Jangan diubah. Soal ada di 02-daftar.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app } from "./02-daftar.mjs";
const api = await jalankan(app);
const sari = { nama: "Sari Wulandari", nim: "22.11.0001", prodi: "Informatika" };
test("daftar", async () => {
  const r = await api.post("/anggota", { body: { ...sari, id: 77 } });
  assert.deepEqual([r.status, r.data], [201, { id: 1, ...sari }]);
});
test("tidak valid", async () => {
  const r = await api.post("/anggota", { body: { nama: "Al", nim: "1", prodi: "Informatika" } });
  assert.equal(r.status, 400);
  assert.equal(r.data.error, "Data tidak valid");
  assert.deepEqual(r.data.detail, [{ field: "nama", pesan: "nama minimal 3 huruf" }, { field: "nim", pesan: "format NIM salah" }]);
});
test("NIM ganda", async () => {
  const r = await api.post("/anggota", { body: { ...sari, nama: "Sari Lain" } });
  assert.deepEqual([r.status, r.data], [409, { error: "NIM sudah terdaftar" }]);
});
test("patch sebagian", async () => {
  const r = await api.patch("/anggota/1", { body: { prodi: "Sistem Informasi" } });
  assert.deepEqual(r.data, { id: 1, ...sari, prodi: "Sistem Informasi" });
});
test("patch kosong", async () => {
  const r = await api.patch("/anggota/1", { body: {} });
  assert.deepEqual([r.status, r.data.detail], [400, [{ field: "", pesan: "tidak ada yang diubah" }]]);
});
test("patch tidak ada", async () => assert.equal((await api.patch("/anggota/9", { body: { nama: "Budi" } })).status, 404));
test.after(() => api.tutup());
