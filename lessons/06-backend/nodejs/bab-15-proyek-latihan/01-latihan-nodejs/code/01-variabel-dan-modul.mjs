/**
 * ============================================================
 * LATIHAN 1.1: Variabel dan Modul
 * ============================================================
 * Materi  : Node.js Dasar
 * Tujuan : Memahami deklarasi variabel, tipe data, dan penggunaan
 *           modul bawaan Node.js (fs, path)
 *
 * Persyaratan:
 * - Mendeklarasikan minimal 3 variabel const dan 2 variabel let
 * - Menggunakan minimal 3 tipe data berbeda
 * - Mengimpor modul fs dan path
 * - Membaca file data.txt menggunakan fs.readFileSync
 * - Menggabungkan path dengan path.join
 * ============================================================
 */

import fs from "node:fs";
import path from "node:path";

// TODO(human): Deklarasikan variabel dengan tipe data yang berbeda
// - const untuk nilai yang tidak berubah (misal: nama aplikasi, versi)
// - let untuk nilai yang bisa berubah (misal: counter, hasil sementara)
// Contoh tipe data: string, number, boolean, array, object


// TODO(human): Buat objek yang menyimpan informasi dari file
// Petunjuk: fs.readFileSync tanpa encoding mengembalikan Buffer, gunakan .toString()


// TODO(human): Gunakan path.join untuk membuat path absolut ke file data.txt
// Petunjuk: import.meta.dirname = folder tempat file ini berada
// (di CommonJS namanya __dirname; di ES Modules tidak ada)


// Tampilkan hasil
console.log('Data dari file:');
console.log(`Nama: ${undefined /* TODO(human): tampilkan nama */}`);
console.log(`Umur: ${undefined /* TODO(human): tampilkan umur */}`);
console.log(`Status: ${undefined /* TODO(human): tampilkan status */}`);
console.log('\nPath lengkap:', undefined /* TODO(human): tampilkan path absolut */);

// ============================================================
// KELUARAN YANG DIHARAPKAN:
// ============================================================
// Data dari file:
// Nama: Budi
// Umur: 25
// Status: Aktif
//
// Path lengkap: lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/data.txt
// ============================================================
