/*
  React Bab 6 · Level 3: Pencarian dengan jeda dan pembatalan

  Pencarian({ cari }) punya input Cari judul. cari(kata, { signal }) mengembalikan Promise
  berisi array buku dan menghormati AbortSignal. Aturan: jangan memanggil cari setiap ketikan,
  tunggu sampai pengguna berhenti mengetik 300 ms (*debounce*); kata kosong (setelah trim)
  tidak memanggil cari dan tidak menampilkan daftar; permintaan lama dibatalkan saat kata
  berubah (signal.aborted menjadi true) dan hasilnya tidak pernah tampil; tampilkan Mencari...
  selama menunggu jawaban, hasilnya sebagai <ul> judul, atau Tidak ada hasil untuk "<kata>".

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-06-effect-dan-fetch/latihan/03-pencarian.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useEffect, useState } from "react";

export default function Pencarian({ cari }) {
  return null;
}
