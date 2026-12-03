/*
  React Bab 10 · Level 2: Uji form masuk

  Tulis uji untuk FormMasuk({ onMasuk }) dari ./form-masuk.jsx. Spesifikasi: input Email dan
  Kata sandi (sandi harus tersembunyi, type="password"); kosong → pesan Email dan kata sandi
  wajib diisi dengan role="alert" dan onMasuk tidak dipanggil; kalau isi, onMasuk({ email,
  sandi }) dipanggil dengan email di-trim dan huruf kecil; selama onMasuk belum selesai,
  tombol bertuliskan Memproses... dan nonaktif; kalau onMasuk melempar error, pesannya tampil
  sebagai alert. Harus menangkap 6 versi salah.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-10-menguji-komponen/latihan/02-form-masuk.uji.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormMasuk from "./form-masuk.jsx";

// tulis ujimu di sini
