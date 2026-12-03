// ============================================================
// 04 — VARIABEL ENVIRONMENT
// Mengelola env di backend dan frontend, plus aturan keamanannya.
// ============================================================
// Jalankan: node --env-file-if-exists=.env code/04-environment-vars.mjs
// Node 20.6+ bisa membaca .env sendiri lewat --env-file, jadi paket
// `dotenv` tidak diperlukan lagi.
// ============================================================

import { randomBytes } from "node:crypto";

// ============================================================
// BAGIAN 1: BACKEND — file .env
// ============================================================

// TODO 1: templat .env.example (JANGAN commit nilai asli!)
export const envExample = `
# Server
PORT=3001
NODE_ENV=development

# Database
# Lokal  : postgresql://belajar:belajar@localhost:5432/perpus (docker compose)
# Railway: diisi otomatis sebagai DATABASE_URL
DATABASE_URL=postgresql://user:password@localhost:5432/myapp

# Autentikasi
JWT_SECRET=isi-dengan-teks-acak-minimal-32-karakter
JWT_EXPIRES_IN=2h

# CORS — origin frontend yang boleh memanggil API (pisahkan dengan koma)
CLIENT_ORIGIN=http://localhost:5173

# Opsional: email (reset password, dll.)
EMAIL_HOST=smtp.example.com
EMAIL_USER=noreply@example.com
EMAIL_PASSWORD=password-email-kamu
`.trim();

// TODO 2: periksa env wajib saat server mulai
/*
function validateEnv() {
  const wajib = ["JWT_SECRET", "DATABASE_URL"];
  const kurang = wajib.filter((nama) => !process.env[nama]);

  if (kurang.length > 0) {
    console.error("[ERROR] Variabel environment wajib belum diisi:");
    for (const nama of kurang) console.error(`  - ${nama}`);
    console.error("\nIsi di:");
    console.error("  Development: file .env (jalankan dengan node --env-file=.env)");
    console.error("  Production : dashboard Railway/Render -> Variables");
    process.exit(1);
  }

  // Rahasia yang terlalu pendek mudah ditebak. Gagalkan, jangan hanya
  // memberi peringatan.
  if (process.env.JWT_SECRET.length < 32) {
    console.error("[ERROR] JWT_SECRET minimal 32 karakter");
    process.exit(1);
  }
}

validateEnv();
*/
// Alternatif yang lebih rapi: parse process.env dengan skema Zod, seperti
// validasi body request di Kelas Node bab 6.

// ============================================================
// BAGIAN 2: BACKEND — satu objek config
// ============================================================

// TODO 3: objek config dengan nilai bawaan
/*
const config = {
  port: Number.parseInt(process.env.PORT || "3001", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "2h",
  },
  db: {
    url: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === "production",
  },
  cors: {
    origins: (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(","),
  },
};
*/

// ============================================================
// BAGIAN 3: BACKEND — membuat JWT_SECRET yang kuat
// ============================================================

// TODO 4: buat rahasia (sekali saja, lalu simpan di dashboard)
//   node -p "crypto.randomBytes(32).toString('hex')"
export function generateSecret() {
  return randomBytes(32).toString("hex");
}

// ============================================================
// BAGIAN 4: FRONTEND — variabel environment Vite
// ============================================================

// TODO 5: file env Vite
/*
.env                  # dimuat di semua mode
.env.local            # override lokal, otomatis diabaikan git (template Vite)
.env.development      # dimuat saat `vite` (mode development)
.env.production       # dimuat saat `vite build` (mode production)

Contoh .env.development:
  VITE_API_URL=http://localhost:3001/api
  VITE_APP_NAME="Aplikasiku (Dev)"

Contoh .env.production:
  VITE_API_URL=https://api-kamu.up.railway.app/api
  VITE_APP_NAME="Aplikasiku"
*/

// TODO 6: memakai env di React/Vite
/*
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";
const APP_NAME = import.meta.env.VITE_APP_NAME || "Aplikasiku";

export const config = {
  apiBaseUrl: API_BASE_URL,
  appName: APP_NAME,
};
*/

// ============================================================
// BAGIAN 5: ATURAN KEAMANAN
// ============================================================

export const securityRules = [
  "1. JANGAN beri awalan VITE_ pada rahasia: nilainya ikut masuk ke bundle browser.",
  "   SALAH: VITE_JWT_SECRET=abc123 (siapa pun bisa melihatnya di DevTools)",
  "   BENAR: JWT_SECRET=abc123 (hanya di backend)",
  "2. Awalan VITE_ hanya untuk konfigurasi PUBLIK, misalnya VITE_API_URL.",
  "3. File .env tidak pernah di-commit. Pastikan .gitignore berisi .env.",
  "4. Pakai .env.example sebagai templat (tanpa nilai asli).",
  "5. Di production, isi env lewat dashboard (Vercel/Railway/Render).",
  "6. Buat rahasia dengan: node -p \"crypto.randomBytes(32).toString('hex')\"",
];

// ============================================================
// BAGIAN 6: DI MANA MENGISI ENV
// ============================================================

export const envVarLocations = {
  development: {
    backend: "file .env di folder server/, dibaca lewat node --env-file=.env",
    frontend: "file .env.local di folder client/",
    urutanMuat: ".env -> .env.local -> .env.[mode] -> .env.[mode].local",
  },
  vercel: {
    backend: "tidak dipakai (Vercel hanya untuk frontend di latihan ini)",
    frontend: "Dashboard -> Settings -> Environment Variables",
    catatan: "Nilai VITE_ ditanam saat build. Deploy ulang setelah mengubahnya.",
  },
  railway: {
    backend: "Project -> Variables -> Add Variable",
    database: "DATABASE_URL diisi otomatis oleh plugin PostgreSQL",
    catatan: "Pakai ${{NAMA}} untuk merujuk variabel lain di Railway",
  },
  render: {
    backend: "Dashboard -> Environment -> Environment Variables atau Secret Files",
    catatan: "Render bisa membuat nilai acak lewat tombol Generate",
  },
};

// ============================================================
// FUNGSI YANG BISA DIJALANKAN
// ============================================================

export function validateEnvVars() {
  const wajib = ["JWT_SECRET", "DATABASE_URL"];
  const kurang = wajib.filter((nama) => !process.env[nama]);

  if (kurang.length > 0) {
    console.log("[ENV] Variabel wajib belum diisi:", kurang.join(", "));
    console.log("[ENV] Development: buat file .env dari .env.example");
    console.log("[ENV] Production : isi di dashboard Railway/Render");
    return false;
  }
  return true;
}

console.log("Modul Variabel Environment");
console.log("---");
console.log("Contoh JWT_SECRET acak:", generateSecret());
console.log("Env wajib lengkap?", validateEnvVars());
console.log("---");
console.log("Templat .env.example:");
console.log(envExample);
