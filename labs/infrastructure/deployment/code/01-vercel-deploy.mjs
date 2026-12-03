// ============================================================
// 01 — DEPLOY FRONTEND KE VERCEL
// Konfigurasi vercel.json dan daftar periksa untuk React + Vite.
// ============================================================
// File ini berisi catatan konfigurasi + daftar periksa. Tidak perlu
// dijalankan. Kalau ingin melihat isinya di terminal:
//   node code/01-vercel-deploy.mjs
// ============================================================

// ============================================================
// TODO 1: buat vercel.json di root proyek frontend
// ============================================================
/*
Format terkini (cek di vercel.com/docs/project-configuration/vercel-json):
`version`, `builds`, dan `routes` adalah format LAMA. Vercel mengenali Vite
otomatis, jadi cukup `rewrites` (field lain hanya kalau perlu).

{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/api/:match*", "destination": "https://backend-kamu.up.railway.app/api/:match*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}

Catatan: urutan penting (aturan pertama yang cocok yang dipakai). File statis
yang ada di hosting didahulukan dari rewrite. Kalau API-mu di domain terpisah
dan dipanggil langsung dari browser, aturan /api di atas tidak perlu.
Field opsional yang berguna: buildCommand, outputDirectory, installCommand,
headers. Cek dokumentasi untuk bentuk persisnya.
*/

// ============================================================
// TODO 2: package.json — pastikan bagian ini ada
// ============================================================
/*
"type": "module",
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint ."
},
"engines": {
  "node": ">=22.12.0"
}
*/

// ============================================================
// TODO 3: vite.config.js — untuk routing SPA
// ============================================================
/*
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // base "/" (bawaan). Jangan pakai "./" untuk SPA dengan React Router:
  // di alamat seperti /buku/12, aset relatif akan dicari di /buku/assets/
  // dan halaman jadi kosong.
  base: "/",
  build: {
    outDir: "dist",
    sourcemap: false, // source map tidak dikirim ke production
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:3001", // proxy hanya untuk dev lokal
    },
  },
});
*/

// ============================================================
// TODO 4: variabel environment untuk frontend
// ============================================================
// Buat .env.production (atau isi di dashboard Vercel):
/*
VITE_API_URL=https://backend-kamu.up.railway.app/api
VITE_APP_NAME="Aplikasi Fullstack Saya"
*/

// PENTING: variabel berawalan VITE_ ikut masuk ke bundle browser!
// JANGAN taruh rahasia (JWT_SECRET, DATABASE_URL) dengan awalan VITE_.
// Siapa pun bisa membacanya di source code halaman.

// ============================================================
// TODO 5: pakai alamat API dari env di kode frontend
// ============================================================
/*
// src/api/client.js
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function minta(path, options = {}) {
  const respons = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include", // kirim cookie sesi HttpOnly
    ...options,
  });
  if (!respons.ok) throw new Error(`HTTP ${respons.status}`);
  return respons.json();
}
*/

// ============================================================
// TODO 6: daftar periksa deploy
// ============================================================
export const deploymentChecklist = {
  sebelumPush: [
    "npm run build  # pastikan build berhasil di laptop",
    "Pastikan .gitignore berisi: node_modules/, .env, dist/, .vercel/",
    'git commit -m "siap deploy"',
    "git push origin main",
  ],
  diDashboardVercel: [
    "Buka vercel.com -> New Project",
    "Import repository GitHub",
    "Framework Preset: Vite",
    "Build Command: npm run build",
    "Output Directory: dist",
    "Environment Variables:",
    "  - VITE_API_URL = https://backend-kamu.up.railway.app/api",
    "Klik Deploy",
  ],
  setelahDeploy: [
    "Salin URL Vercel (misalnya https://aplikasi-kamu.vercel.app)",
    "Tambahkan URL itu ke CLIENT_ORIGIN di backend",
    "Deploy ulang atau restart backend",
    "Uji: buka URL Vercel, coba login/register",
    "Uji: refresh halaman di sub-rute (/dashboard, /profile)",
    "Cek console browser: ada error CORS? Perbaiki dulu",
  ],
};

// ============================================================
// TODO 7: kalau bermasalah
// ============================================================
export const troubleshooting = {
  layarKosong: [
    "Cek VITE_API_URL menunjuk ke backend yang benar",
    "Cek CORS backend mengizinkan domain Vercel",
    "Cek tab Network: apakah request API berhasil?",
    "Cek base di vite.config.js bernilai '/' (bukan './')",
  ],
  routing404: [
    'vercel.json butuh rewrite: { "source": "/(.*)", "destination": "/index.html" }',
    "Rewrite ini meneruskan semua rute ke index.html, lalu React Router yang menangani",
  ],
  buildGagal: [
    "Cek versi Node.js sama dengan field engines di package.json",
    "Jalankan npm run build di laptop, perbaiki error-nya dulu",
    "Cek semua import bisa ditemukan (tidak ada dependency yang lupa dipasang)",
  ],
};

console.log("Daftar periksa deploy Vercel:");
console.log(JSON.stringify(deploymentChecklist, null, 2));
