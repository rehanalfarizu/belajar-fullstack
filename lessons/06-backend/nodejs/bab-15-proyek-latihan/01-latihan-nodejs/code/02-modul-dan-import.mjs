/**
 * ============================================================
 * LATIHAN 1.2: Modul dan Import
 * ============================================================
 * Materi  : Node.js Dasar
 * Tujuan  : Membuat modul sendiri, mengekspornya dengan `export`,
 *           lalu mengimpornya di file utama. Juga memakai modul os
 *           untuk mendapatkan informasi sistem.
 *
 * Persyaratan:
 * - Membuat modul calculator.mjs (ekspor fungsi penjumlahan dan pengurangan)
 * - Membuat modul greeting.mjs (ekspor fungsi sapaan)
 * - Mengimpor kedua modul di file utama dan memanggil fungsinya
 * - Memakai modul os untuk nama user dan jumlah CPU
 * ============================================================
 */

// TODO(human): Buat file calculator.mjs di folder yang sama
// Ekspor fungsi add(a, b) dan subtract(a, b), contoh:
//   export function add(a, b) { ... }

// TODO(human): Buat file greeting.mjs di folder yang sama
// Ekspor fungsi greet(name) yang mengembalikan string sapaan

// TODO(human): Impor kedua modul. Path relatif wajib lengkap dengan ekstensi:
// import { add, subtract } from "./calculator.mjs";
// import { greet } from "./greeting.mjs";

import os from "node:os";

// TODO(human): Panggil fungsi dari modul calculator
// console.log('Kalkulator:');
// console.log(`5 + 3 = ${add(5, 3)}`);
// console.log(`10 - 4 = ${subtract(10, 4)}`);

// TODO(human): Panggil fungsi dari modul greeting
// console.log(`\nSalam untuk Budi: ${greet('Budi')}`);

// TODO(human): Gunakan modul os untuk info sistem
// console.log(`\nUser sistem: ${os.userInfo().username}`);
// console.log(`Jumlah CPU: ${os.cpus().length}`);

// ============================================================
// KELUARAN YANG DIHARAPKAN:
// ============================================================
// Kalkulator:
// 5 + 3 = 8
// 10 - 4 = 6
//
// Salam untuk Budi: Halo Budi, selamat datang!
// User sistem: nama-user
// Jumlah CPU: 8
// ============================================================
