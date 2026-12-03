/*
  Node.js Bab 13 · Level 2: Layanan peminjaman dengan repository palsu

  Export buatLayananPeminjaman({ repoAnggota, repoBuku, repoPeminjaman, hariIni }) dengan
  method pinjam(anggotaId, bukuId). Repository yang dipakai: repoAnggota.cariId,
  repoAnggota.jumlahPinjamanAktif, repoBuku.cariId (objek dengan stok),
  repoBuku.kurangiStok(id), repoPeminjaman.tambah({ anggotaId, bukuId, tanggalPinjam,
  jatuhTempo }). hariIni() mengembalikan tanggal "YYYY-MM-DD". Aturan, diperiksa berurutan:
  anggota tidak ada → ErrorHttp(404, "Anggota tidak ditemukan"); buku tidak ada → 404 "Buku
  tidak ditemukan"; pinjaman aktif ≥ 3 → 409 "Batas pinjam tercapai"; stok 0 → 409 "Stok
  habis". Berhasil: kurangi stok, tambah catatan dengan jatuh tempo 7 hari kemudian (hati-hati
  akhir bulan), kembalikan hasil repoPeminjaman.tambah. Kalau gagal, tidak ada yang boleh
  diubah. Uji memakai repository palsu.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-13-struktur-proyek/latihan/02-layanan-pinjam.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { ErrorHttp } from "./error.mjs";

export function buatLayananPeminjaman({ repoAnggota, repoBuku, repoPeminjaman, hariIni }) {
  return {
  };
}
