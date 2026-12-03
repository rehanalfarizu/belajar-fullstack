/*
  React Bab 6 · Level 2: Detail buku dengan empat keadaan

  DetailBuku({ id, ambil }): ambil(id) adalah fungsi async (diberikan dari luar) yang
  mengembalikan objek buku, null kalau tidak ada, atau melempar error. Tampilkan: Memuat...
  (role="status"); error → Gagal memuat: <pesan> dan tombol Coba lagi yang memanggil ambil
  lagi; null → Buku tidak ditemukan; berhasil → heading judul dan paragraf penulis. Saat id
  berubah, ambil ulang. Kalau jawaban untuk id lama tiba setelah id berganti, abaikan.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-06-effect-dan-fetch/latihan/02-detail.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useEffect, useState } from "react";

export default function DetailBuku({ id, ambil }) {
  return null;
}
