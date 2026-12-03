/*
  React Bab 8 · Level 3: Daftar pinjam bersama

  Pakai reducer Level 1 dengan useReducer di dalam context. Export: PenyediaKeranjang, hook
  useKeranjang() ({ buku, pesan, tambah(buku), hapus(id), kosongkan() }), TombolPinjam({ buku
  }) (teks Pinjam, atau Sudah di daftar dan disabled kalau sudah ada; aria-label Pinjam
  <judul>), JumlahKeranjang (teks Daftar pinjam (2)), dan DaftarKeranjang (pesan dengan
  role="status" kalau ada, <ul> judul dengan tombol Hapus <judul>, tombol Kosongkan kalau
  tidak kosong). Komponen-komponen ini dipasang berjauhan tanpa mengoper props.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-08-context-dan-reducer/latihan/03-keranjang.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { createContext, useContext, useReducer } from "react";
import { AWAL, keranjangReducer } from "./01-reducer.js";
import { BUKU } from "./buku.js";

export function PenyediaKeranjang({ children }) {
  return children;
}

export function useKeranjang() {
  return {};
}

export function TombolPinjam({ buku }) {
  return null;
}

export function JumlahKeranjang() {
  return null;
}

export function DaftarKeranjang() {
  return null;
}

export default function Contoh() {
  return (
    <PenyediaKeranjang>
      <JumlahKeranjang />
      <ul>
        {BUKU.slice(0, 5).map((b) => (
          <li key={b.id}>
            {b.judul} <TombolPinjam buku={b} />
          </li>
        ))}
      </ul>
      <DaftarKeranjang />
    </PenyediaKeranjang>
  );
}
