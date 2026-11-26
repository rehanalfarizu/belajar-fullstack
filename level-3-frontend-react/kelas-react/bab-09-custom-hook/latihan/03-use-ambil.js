/*
  React Bab 9 · Level 3: useAmbil

  Export useAmbil(ambil, deps) yang menjalankan ambil() (fungsi async) setiap kali isi array
  deps berubah, dan mengembalikan { data, memuat, error, ulangi }. error berisi pesan error
  (teks) atau null. ulangi() menjalankan ambil lagi. Jawaban yang tiba setelah deps berubah
  diabaikan. Inilah hook yang dipakai proyek bab 12 untuk semua pengambilan data.

  Uji dari folder kelas-react:
    npm run uji -- bab-09-custom-hook/latihan/03-use-ambil.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useEffect, useState } from "react";

export function useAmbil(ambil, deps) {
  return {};
}
