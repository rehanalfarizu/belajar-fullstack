/*
  React Bab 7 · Level 3: Filter di alamat

  Export Katalog() (tanpa router) dengan input Cari dan select Kategori (Semua = kosong) yang
  nilainya disimpan di query alamat (?cari=...&kategori=...) dengan useSearchParams, bukan
  useState. Parameter yang kosong tidak ditulis di alamat. Tampilkan n buku dan <ul> judul.
  Membuka /buku?cari=andrea langsung menampilkan hasil saringnya. Tombol Hapus filter muncul
  hanya kalau ada filter, dan mengosongkan alamat. Uji juga memeriksa tombol Back (riwayat)
  mengembalikan filter sebelumnya.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-07-react-router/latihan/03-filter-url.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { MemoryRouter, useSearchParams } from "react-router";
import { BUKU } from "./buku.js";

export function Katalog() {
  return null;
}

export default function Aplikasi() {
  return (
    <MemoryRouter initialEntries={["/buku"]}>
      <Katalog />
    </MemoryRouter>
  );
}
