// Uji otomatis. Jangan diubah. Soal ada di 01-repo-anggota.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { buatRepoAnggota } from "./01-repo-anggota.mjs";

before(siapkanDatabase);
after(() => pool.end());
const repo = buatRepoAnggota(pool);
test("semua", async () => {
  const s = await repo.semua();
  assert.equal(s.length, 6);
  assert.deepEqual(s[0], { id: 1, nama: "Sari Wulandari", nim: "22.11.0001", prodi: "Informatika" });
});
test("cariId", async () => {
  assert.equal((await repo.cariId(3)).nama, "Rina Kusuma");
  assert.equal(await repo.cariId(99), null);
});
test("jumlahPinjamanAktif berupa angka", async () => {
  assert.equal(await repo.jumlahPinjamanAktif(1), 1);
  assert.equal(await repo.jumlahPinjamanAktif(6), 0);
});
test("tambah", async () => {
  const baru = await repo.tambah({ nama: "Fajar Nugroho", nim: "24.11.0007", prodi: "Informatika" });
  assert.deepEqual(baru, { id: 7, nama: "Fajar Nugroho", nim: "24.11.0007", prodi: "Informatika" });
  assert.equal((await repo.semua()).length, 7);
});
