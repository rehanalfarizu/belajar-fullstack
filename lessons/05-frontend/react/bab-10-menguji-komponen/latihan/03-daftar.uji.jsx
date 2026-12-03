/*
  React Bab 10 · Level 3: Uji daftar dengan data palsu

  Tulis uji untuk DaftarBuku({ ambil }) dari ./daftar-buku.jsx, dengan ambil berupa vi.fn().
  Spesifikasi: selama menunggu tampil Memuat... (role="status"); berhasil → <li> judul, dengan
  (habis) untuk stok 0 dan tidak ada angka 0 yang tersesat; array kosong → Belum ada buku.;
  error → alert berisi Gagal: <pesan error> dan tombol Coba lagi yang memanggil ambil lagi.
  Harus menangkap 5 versi salah.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-10-menguji-komponen/latihan/03-daftar.uji.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DaftarBuku from "./daftar-buku.jsx";

// tulis ujimu di sini
