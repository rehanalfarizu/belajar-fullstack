// ============================================================
// 03 — DATABASE DI PRODUCTION
// Koneksi PostgreSQL, migrasi, dan data awal (seed).
// ============================================================
// Install : npm install pg bcryptjs
// Jalankan: node --env-file=.env code/03-database-production.mjs
//           (.env berisi DATABASE_URL; PostgreSQL lokal dari
//           `docker compose up -d` di root repo)
// File yang sama dipakai di lokal dan di production (Railway/Render).
// ============================================================

import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;

// ============================================================
// TODO 1: konfigurasi database berdasarkan environment
// ============================================================
/*
const env = process.env.NODE_ENV || "development";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Di production, sambungan ke database lewat internet wajib TLS DAN
  // sertifikatnya diverifikasi. JANGAN pakai { rejectUnauthorized: false }:
  // itu mematikan verifikasi, jadi koneksi bisa disadap (man-in-the-middle).
  // Kalau provider memberi file CA, isi DATABASE_CA_CERT dengan isinya.
  ssl: env === "production" ? { ca: process.env.DATABASE_CA_CERT } : false,
  max: 20, // jumlah koneksi maksimal di pool
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 2_000,
});
*/

// ============================================================
// TODO 2: fungsi bantu query
// ============================================================
/*
async function query(text, params) {
  const mulai = Date.now();
  try {
    const hasil = await pool.query(text, params);
    const durasi = Date.now() - mulai;
    // Jangan mencatat isi params: bisa berisi data pribadi atau password hash.
    console.log("[DB] query", { text: text.slice(0, 50), durasi, baris: hasil.rowCount });
    return hasil;
  } catch (error) {
    console.error("[DB] query gagal:", error.message);
    throw error;
  }
}
*/

// ============================================================
// TODO 3: uji koneksi
// ============================================================
/*
async function testConnection() {
  try {
    const hasil = await query("SELECT NOW() AS sekarang, version() AS versi");
    console.log("[DB] Tersambung:", hasil.rows[0].sekarang);
    console.log("[DB] Versi PostgreSQL:", hasil.rows[0].versi);
  } catch (error) {
    console.error("[DB] Gagal tersambung:", error.message);
    process.exit(1);
  }
}
*/

// ============================================================
// TODO 4: skema / migrasi
// ============================================================
// Di sini migrasi ditulis sebagai string agar konsepnya terlihat. Di proyek
// nyata, setiap perubahan skema adalah satu file migrasi bernomor yang
// dijalankan oleh alat migrasi (dibahas di Kelas Fullstack bab 08).
/*
const MIGRATIONS = {
  createUsersTable: `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(20) DEFAULT 'user',
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    );
  `,
  createPostsTable: `
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      content TEXT,
      author_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      status VARCHAR(20) DEFAULT 'draft',
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    );
  `,
  createCommentsTable: `
    CREATE TABLE IF NOT EXISTS comments (
      id SERIAL PRIMARY KEY,
      content TEXT NOT NULL,
      post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
      author_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `,
};

async function runMigrations() {
  console.log("[MIGRASI] Menjalankan migrasi...");
  await query(MIGRATIONS.createUsersTable);
  await query(MIGRATIONS.createPostsTable);
  await query(MIGRATIONS.createCommentsTable);
  console.log("[MIGRASI] Selesai.");
}
*/

// ============================================================
// TODO 5: data awal (hanya untuk development/testing)
// ============================================================
/*
import bcrypt from "bcryptjs";

async function seedData() {
  console.log("[SEED] Mengisi data awal...");
  const passwordHash = await bcrypt.hash("password123", 12);

  await query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING`,
    ["Admin", "admin@example.com", passwordHash, "admin"],
  );

  await query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING`,
    ["User", "user@example.com", passwordHash, "user"],
  );

  await query(
    `INSERT INTO posts (title, content, author_id, status)
     VALUES ($1, $2, 1, 'published'),
            ($3, $4, 2, 'published')`,
    ["Post Pertama", "Halo dunia!", "Post Kedua", "Express itu enak!"],
  );

  console.log("[SEED] Selesai.");
}
*/

// ============================================================
// TODO 6: health check yang ikut memeriksa database
// ============================================================
/*
app.get("/api/health/db", async (req, res) => {
  try {
    await query("SELECT 1");
    res.json({ db: "tersambung", timestamp: new Date().toISOString() });
  } catch (error) {
    // Pesan error asli cukup di log server, jangan dikirim ke klien.
    console.error("[DB] health check gagal:", error.message);
    res.status(503).json({ db: "terputus" });
  }
});
*/

// ============================================================
// TODO 7: migrasi dan seed saat start (hanya development)
// ============================================================
/*
if (env === "development") {
  await testConnection();
  await runMigrations();
  await seedData();
  console.log("[INIT] Persiapan development selesai");
} else {
  // Production: cukup uji koneksi. Migrasi dijalankan sebagai langkah
  // deploy tersendiri, bukan setiap kali server menyala.
  await testConnection();
}
*/

// ============================================================
// IMPLEMENTASI YANG BISA DIJALANKAN
// ============================================================

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://belajar:belajar@localhost:5432/perpus",
  ssl: process.env.NODE_ENV === "production" ? { ca: process.env.DATABASE_CA_CERT } : false,
});

export async function query(text, params) {
  return pool.query(text, params);
}

export async function testConnection() {
  const hasil = await query("SELECT NOW() AS sekarang");
  console.log("[DB] Tersambung pada:", hasil.rows[0].sekarang);
}

export async function runMigrations() {
  await query(`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    created_at TIMESTAMPTZ DEFAULT now()
  )`);
  await query(`CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    author_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'draft',
    created_at TIMESTAMPTZ DEFAULT now()
  )`);
  console.log("[DB] Migrasi selesai");
}

// Bagian ini hanya jalan kalau file dijalankan langsung (`node ...`),
// bukan saat diimpor oleh file lain.
const dijalankanLangsung = process.argv[1] === fileURLToPath(import.meta.url);
if (dijalankanLangsung) {
  try {
    await testConnection();
  } catch {
    console.log("[DB] Gagal tersambung. Cek DATABASE_URL di .env dan pastikan");
    console.log("     PostgreSQL menyala (`docker compose up -d` di root repo).");
  } finally {
    await pool.end();
  }
}
