/*
  Node.js Bab 10 · Level 1: Modul password

  Export hashPassword(password) dan cocokkanPassword(password, tersimpan), keduanya async
  (pakai promisify(scrypt)), dengan format salt:hash (salt 16 byte acak dalam hex, hash 64
  byte dalam hex). cocokkanPassword mengembalikan false (bukan melempar error) kalau tersimpan
  rusak, misalnya "", "abc", atau tanpa titik dua. Hash di database latihan dibuat dengan cara
  ini, jadi fungsimu harus cocok dengan password sari12345.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-10-autentikasi/latihan/01-password.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

export async function hashPassword(password) {
}

export async function cocokkanPassword(password, tersimpan) {
}
