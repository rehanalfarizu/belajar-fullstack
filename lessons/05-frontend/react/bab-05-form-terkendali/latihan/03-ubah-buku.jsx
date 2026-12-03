/*
  React Bab 5 · Level 3: Form ubah buku

  Komponen UbahBuku({ awal, onSimpan }): form yang terisi dari awal ({ judul, penulis,
  kategori, tahun, stok }, angka berupa number). Field: Judul, Penulis, select Kategori, Tahun
  dan Stok (type number). Tombol Simpan disabled kalau belum ada yang berubah dibanding awal;
  tombol Batal mengembalikan semua isi ke awal. Saat disimpan, onSimpan menerima data dengan
  tipe yang benar: tahun dan stok berupa number (tahun kosong → null), teks di-trim. Stok
  negatif atau bukan bilangan bulat: tampilkan Stok harus bilangan bulat ≥ 0 dan jangan
  simpan.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-05-form-terkendali/latihan/03-ubah-buku.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useState } from "react";

export default function UbahBuku({ awal, onSimpan = () => {} }) {
  return null;
}
