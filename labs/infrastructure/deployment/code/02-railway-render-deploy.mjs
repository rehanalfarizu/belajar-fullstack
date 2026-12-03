// ============================================================
// 02 — DEPLOY BACKEND KE RAILWAY / RENDER
// Konfigurasi server, CORS, dan environment untuk production.
// ============================================================
// File ini berisi catatan konfigurasi + templat kode. Tidak perlu
// dijalankan. Kalau ingin melihat isinya di terminal:
//   node code/02-railway-render-deploy.mjs
// Railway: railway.app | Render: render.com
// ============================================================

// ============================================================
// TODO 1: package.json backend untuk Railway/Render
// ============================================================
/*
{
  "name": "api-saya",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.mjs",
    "dev": "node --watch --env-file=.env server.mjs"
  },
  "engines": {
    "node": ">=22.12.0"
  }
}

Catatan:
- "type": "module" membuat file .js dibaca sebagai ESM. Kalau memakai
  ekstensi .mjs seperti Kelas Node, field ini opsional.
- Di production, variabel env diisi lewat dashboard, jadi `start` tidak
  memakai --env-file.
- `node --watch` sudah bawaan Node, tidak perlu nodemon.
*/

// ============================================================
// TODO 2: server.mjs — konfigurasi siap production
// ============================================================
/*
import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();
const PORT = process.env.PORT || 3001; // Railway/Render mengisi PORT

// CORS: daftar origin diambil dari env, dipisah koma. Contoh:
//   CLIENT_ORIGIN=http://localhost:5173,https://aplikasi-kamu.vercel.app
// Jangan menulis "https://*.vercel.app" di array: cors tidak mengenal
// wildcard di string, jadi origin itu tidak akan pernah cocok.
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true, // izinkan cookie lintas origin
  }),
);

app.use(helmet()); // header keamanan
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const server = app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});

// Platform mengirim SIGTERM saat deploy ulang. Tutup server dengan rapi.
process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});
*/

// ============================================================
// TODO 3: variabel environment di dashboard Railway
// ============================================================
export const railwayEnvVars = {
  // Isi di Railway dashboard -> tab Variables
  wajib: {
    DATABASE_URL: "postgresql://user:password@host:5432/dbname",
    JWT_SECRET: "buat-dengan-openssl-rand-hex-32",
    NODE_ENV: "production",
    CLIENT_ORIGIN: "https://aplikasi-kamu.vercel.app",
  },
  opsional: {
    PORT: "3001", // Railway mengisinya otomatis
  },
};

// Membuat JWT_SECRET yang kuat:
//   Mac/Linux: openssl rand -hex 32
//   Node     : node -p "crypto.randomBytes(32).toString('hex')"

// ============================================================
// TODO 4: langkah deploy di Railway
// ============================================================
export const railwaySteps = [
  "1. Buka railway.app -> New Project -> Deploy from GitHub repo",
  "2. Pilih repository yang berisi kode server",
  "3. Railway mengenali Node.js otomatis; start command: npm start",
  "4. Tambah database: New -> Database -> PostgreSQL",
  "5. Isi variabel environment di tab Variables",
  "6. DATABASE_URL diisi otomatis oleh plugin PostgreSQL",
  "7. Klik Deploy, tunggu build selesai",
  "8. Salin URL deploy (https://api-kamu.up.railway.app)",
];

// ============================================================
// TODO 5: perbarui CORS setelah frontend online
// ============================================================
// Tambahkan URL Vercel ke CLIENT_ORIGIN di dashboard backend, lalu
// deploy ulang. Tidak perlu mengubah kode, karena daftar origin dibaca
// dari env.

// ============================================================
// TODO 6: alternatif Render
// ============================================================
export const renderConfig = {
  // render.yaml (atau isi manual di dashboard):
  /*
  services:
    - type: web
      name: api-saya
      runtime: node
      buildCommand: npm ci
      startCommand: npm start
      plan: free
      envVars:
        - key: DATABASE_URL
          sync: false         # isi di dashboard Render
        - key: JWT_SECRET
          generateValue: true # Render membuat nilai acak
        - key: NODE_ENV
          value: production
  */
};

// ============================================================
// TODO 7: sambungkan frontend ke backend yang sudah online
// ============================================================
// Setelah backend online, ubah env di Vercel:
//   VITE_API_URL = https://api-kamu.up.railway.app/api

// ============================================================
// TODO 8: cek health check
// ============================================================
/*
Setelah deploy, uji endpoint health:
  curl https://api-kamu.up.railway.app/api/health

Response yang diharapkan:
  { "status": "ok", "timestamp": "..." }

Kalau gagal:
- Cek log Railway: project -> deployment -> logs
- Cek variabel environment sudah terisi
- Cek server mendengarkan PORT dari env, bukan angka tetap
*/

console.log("Langkah deploy Railway:");
for (const langkah of railwaySteps) console.log(`  ${langkah}`);
