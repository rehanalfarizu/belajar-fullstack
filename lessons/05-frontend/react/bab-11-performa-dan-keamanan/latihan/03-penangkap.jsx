/*
  React Bab 11 · Level 3: Error boundary dan lazy

  Export class PenangkapError yang menangkap error render di anak-anaknya dan menampilkan
  alert Bagian ini gagal dimuat. beserta tombol Coba lagi yang mengosongkan error dan merender
  ulang anaknya. Props cadangan (opsional) menggantikan tampilan bawaan. Export juga default
  Dasbor yang memuat ./laporan.jsx dengan lazy di dalam Suspense (fallback Memuat laporan...)
  dan PenangkapError, tapi hanya setelah tombol Buka laporan diklik.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-11-performa-dan-keamanan/latihan/03-penangkap.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { Component, lazy, Suspense, useState } from "react";

export class PenangkapError extends Component {
  render() {
    return this.props.children;
  }
}

export default function Dasbor() {
  return null;
}
