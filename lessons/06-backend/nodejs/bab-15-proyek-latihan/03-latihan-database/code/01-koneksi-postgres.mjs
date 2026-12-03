/**
 * ============================================================
 * LATIHAN 3.1: PostgreSQL Dasar
 * ============================================================
 * Materi  : Database dan ORM
 * Tujuan  : Menghubungkan Node.js ke PostgreSQL, menulis query SQL
 *           dasar, dan memahami connection pool.
 *
 * Persyaratan:
 * - Koneksi ke PostgreSQL menggunakan pg.Pool
 * - CREATE TABLE users (id, name, email, created_at)
 * - INSERT 3 data user
 * - SELECT semua data user
 * - pool.end() untuk menutup koneksi
 *
 * Paket   : pg (sudah ada di package.json bab ini)
 * Prasyarat: `docker compose up -d` dari root repo, dan file .env di folder
 *            bab ini berisi DATABASE_URL (salin dari kelas-node/.env.example)
 * Jalankan: node --env-file=.env 03-latihan-database/code/01-koneksi-postgres.mjs
 * ============================================================
 */

import pg from "pg";

// ============================================================
// KONFIGURASI KONEKSI
// TODO(human): Buat pool dari DATABASE_URL, sama seperti bab 9
// const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
// Jangan menulis password di kode. Nilainya dari .env, dan .env tidak di-commit.

// ============================================================
// FUNGSI: Buat Tabel
// TODO(human): Jalankan query CREATE TABLE IF NOT EXISTS users
// Kolom: id (SERIAL PRIMARY KEY), name (VARCHAR 100), email (VARCHAR 100 UNIQUE), created_at (TIMESTAMP DEFAULT NOW())
// const createTable = async () => { ... }

// ============================================================
// FUNGSI: Insert Data
// TODO(human): Insert 3 user dengan query parameterized
// Gunakan $1, $2 untuk parameter
// Budi Santoso (budi@email.com), Siti Aminah (siti@email.com), Andi Wijaya (andi@email.com)

// ============================================================
// FUNGSI: Ambil Semua User
// TODO(human): SELECT * FROM users ORDER BY id
// Kembalikan hasil kueri

// ============================================================
// MAIN EXECUTION
// TODO(human): tulis main() sesuai soal

// main().catch(err => { console.error('Error:', err); pool.end(); });

// ============================================================
// KELUARAN YANG DIHARAPKAN:
// ============================================================
// Database: perpus
// Tabel 'users' berhasil dibuat.
//
// User berhasil ditambahkan:
// - Budi Santoso (budi@email.com)
// - Siti Aminah (siti@email.com)
// - Andi Wijaya (andi@email.com)
//
// Jumlah user: 3
// ============================================================
