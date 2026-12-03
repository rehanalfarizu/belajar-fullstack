import { test } from "node:test";
import assert from "node:assert/strict";
import { buatLayananBuku } from "./buku.service.mjs";

// Repository palsu: tanpa database, cepat, dan hasilnya kita tentukan sendiri.
const repoPalsu = {
  async cariId(id) {
    return id === 1 ? { id: 1, judul: "Sapiens", kategori: "nonfiksi", stok: 0 } : null;
  },
};
const layanan = buatLayananBuku({ repoBuku: repoPalsu });

test("detail menambahkan status tersedia", async () => {
  assert.equal((await layanan.detail(1)).tersedia, false);
});

test("detail buku yang tidak ada: 404", async () => {
  await assert.rejects(layanan.detail(2), { status: 404, message: "Buku tidak ditemukan" });
});
