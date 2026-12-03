/*
  React Bab 8 · Level 2: Tema terang dan gelap

  Export PenyediaTema (menyimpan "terang" atau "gelap", awal dari props awal, bawaan
  "terang"), hook useTema() yang mengembalikan { tema, alihkan } dan melempar error useTema
  harus dipakai di dalam PenyediaTema di luar penyedia, dan komponen TombolTema yang
  bertuliskan Mode gelap saat terang dan Mode terang saat gelap. Penyedia membungkus anak-
  anaknya dengan <div data-tema={tema}>. Default export berisi contoh pemakaian.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-08-context-dan-reducer/latihan/02-tema.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { createContext, useContext, useState } from "react";

export function PenyediaTema({ awal = "terang", children }) {
  return children;
}

export function useTema() {
  return {};
}

export function TombolTema() {
  return null;
}

export default function Contoh() {
  return (
    <PenyediaTema>
      <TombolTema />
    </PenyediaTema>
  );
}
