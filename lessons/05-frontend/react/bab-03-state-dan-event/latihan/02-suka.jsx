/*
  React Bab 3 · Level 2: Tombol suka yang aksesibel

  Tombol Suka yang bisa ditekan untuk menyukai dan ditekan lagi untuk membatalkan. Atribut
  aria-pressed harus true/false sesuai keadaan (pembaca layar membacanya sebagai tombol
  on/off). Di sebelahnya teks 12 orang menyukai (angka awal dari props jumlahAwal, bawaan 12)
  yang bertambah/berkurang 1. Tambahkan tombol Suka 3x (uji) yang memanggil fungsi suka/batal
  tiga kali berturut-turut dalam satu klik: hasilnya harus sama dengan menekan tiga kali (dari
  belum suka → suka). Pikirkan kenapa ini sulit.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-03-state-dan-event/latihan/02-suka.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useState } from "react";

export default function Suka({ jumlahAwal = 12 }) {
  return null;
}
