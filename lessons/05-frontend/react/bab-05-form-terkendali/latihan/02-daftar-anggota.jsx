/*
  React Bab 5 · Level 2: Validasi terpisah dan aksesibel

  Export fungsi murni validasi({ nama, nim, prodi }) yang mengembalikan objek error: nama
  minimal 3 huruf (setelah trim) → "Nama minimal 3 huruf"; nim format 22.11.0001 → "Format NIM
  salah"; prodi wajib dipilih → "Pilih program studi". Data benar → {}. Default export: form
  dengan input Nama, NIM, select Program studi (opsi kosong -- pilih -- lalu tiga prodi),
  tombol Daftar. Error tampil setelah kirim pertama, setiap input salah diberi aria-
  invalid="true" dan aria-describedby ke pesannya, dan fokus pindah ke input salah yang
  pertama. Kalau sah, panggil props onDaftar(data) dengan nama sudah di-trim.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-05-form-terkendali/latihan/02-daftar-anggota.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useState } from "react";

export function validasi({ nama, nim, prodi }) {
  return {};
}

export default function DaftarAnggota({ onDaftar = () => {} }) {
  return null;
}
