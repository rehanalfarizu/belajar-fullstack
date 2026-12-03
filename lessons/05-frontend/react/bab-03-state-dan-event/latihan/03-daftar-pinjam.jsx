/*
  React Bab 3 · Level 3: Daftar pinjam dengan aturan

  Tampilkan 4 buku dari PILIHAN, masing-masing dengan tombol Pinjam <judul>. Buku yang
  dipinjam masuk ke daftar (<ul> dengan label aria-label="Daftar pinjam"), masing-masing
  dengan tombol Batal <judul>. Aturan: maksimal 3 buku; buku yang sama tidak bisa dua kali
  (tombol pinjamnya disabled); saat daftar penuh, semua tombol pinjam disabled dan muncul
  pesan Daftar penuh (maksimal 3 buku) dengan role="status"; daftar kosong menampilkan Belum
  ada buku dipilih. State tidak boleh diubah langsung.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-03-state-dan-event/latihan/03-daftar-pinjam.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useState } from "react";

const PILIHAN = ["Laskar Pelangi", "Bumi Manusia", "Sapiens", "Clean Code"];

export default function DaftarPinjam() {
  return null;
}
