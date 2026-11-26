// Uji otomatis. Jangan diubah. Soal ada di 02-layanan-pinjam.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { ErrorHttp } from "./error.mjs";
import { buatLayananPeminjaman } from "./02-layanan-pinjam.mjs";

function siapkan({ aktif = 0, stok = 2, hari = "2026-11-28" } = {}) {
  const catatan = [];
  const layanan = buatLayananPeminjaman({
    repoAnggota: {
      cariId: async (id) => (id === 1 ? { id: 1, nama: "Sari" } : null),
      jumlahPinjamanAktif: async () => aktif,
    },
    repoBuku: {
      cariId: async (id) => (id === 7 ? { id: 7, judul: "Sapiens", stok } : null),
      kurangiStok: async (id) => catatan.push(["kurangiStok", id]),
    },
    repoPeminjaman: {
      tambah: async (data) => {
        catatan.push(["tambah", data]);
        return { id: 11, ...data };
      },
    },
    hariIni: () => hari,
  });
  return { layanan, catatan };
}

test("berhasil, jatuh tempo melewati akhir bulan", async () => {
  const { layanan, catatan } = siapkan();
  const p = await layanan.pinjam(1, 7);
  assert.deepEqual(p, { id: 11, anggotaId: 1, bukuId: 7, tanggalPinjam: "2026-11-28", jatuhTempo: "2026-12-05" });
  assert.deepEqual(catatan[0], ["kurangiStok", 7]);
  assert.equal(catatan.length, 2);
});

test("akhir tahun", async () => {
  const { layanan } = siapkan({ hari: "2026-12-29" });
  assert.equal((await layanan.pinjam(1, 7)).jatuhTempo, "2027-01-05");
});

const gagal = async (opsi, a, b, status, pesan) => {
  const { layanan, catatan } = siapkan(opsi);
  await assert.rejects(layanan.pinjam(a, b), (e) => e instanceof ErrorHttp && e.status === status && e.message === pesan);
  assert.deepEqual(catatan, [], "tidak ada yang boleh berubah");
};

test("anggota tidak ada", () => gagal({}, 2, 7, 404, "Anggota tidak ditemukan"));
test("buku tidak ada", () => gagal({}, 1, 8, 404, "Buku tidak ditemukan"));
test("batas pinjam", () => gagal({ aktif: 3 }, 1, 7, 409, "Batas pinjam tercapai"));
test("stok habis", () => gagal({ stok: 0 }, 1, 7, 409, "Stok habis"));
test("urutan aturan: batas diperiksa sebelum stok", () => gagal({ aktif: 3, stok: 0 }, 1, 7, 409, "Batas pinjam tercapai"));
