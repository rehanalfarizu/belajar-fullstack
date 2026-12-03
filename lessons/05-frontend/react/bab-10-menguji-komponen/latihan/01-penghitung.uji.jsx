/*
  React Bab 10 · Level 1: Uji penghitung

  Tulis uji untuk Penghitung dari ./penghitung.jsx. Spesifikasi: props awal (bawaan 0) dan
  maks (bawaan 5); menampilkan Jumlah: n; tombol Tambah (+1) dan Kurang (−1); Kurang nonaktif
  di 0, Tambah nonaktif di maks; Atur ulang kembali ke awal. Harus menangkap 5 versi salah.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-10-menguji-komponen/latihan/01-penghitung.uji.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Penghitung from "./penghitung.jsx";

// tulis ujimu di sini
