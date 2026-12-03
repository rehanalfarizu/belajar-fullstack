// ============================================================
// SOAL 04 — PACKAGE.JSON DAN NPM
// ============================================================
//
// LANGKAH 1: Jalankan di terminal, di folder proyek barumu:
//
//   npm init -y
//   npm pkg set type=module
//
// `type=module` membuat semua file .js di proyek itu dibaca sebagai
// ES Modules (import/export), sama seperti Kelas Node.
//
// LANGKAH 2: Pasang dependency:
//
//   npm install express
//   npm install --save-dev @types/node
//
// LANGKAH 3: Lihat hasilnya di package.json. Kenapa express masuk
// "dependencies" dan @types/node masuk "devDependencies"?
//
// LANGKAH 4: Buat src/index.js:
//
//   import express from "express";
//   const app = express();
//   app.get("/", (req, res) => res.send("Halo Express!"));
//   app.listen(3000, () => console.log("Jalan di :3000"));
//
// LANGKAH 5: Tambahkan ke "scripts" di package.json:
//   "scripts": {
//     "start": "node src/index.js",
//     "dev": "node --watch src/index.js"
//   }
//
// `node --watch` memulai ulang server setiap file berubah. Dulu orang
// memakai paket nodemon untuk ini; sekarang sudah bawaan Node.
//
// LANGKAH 6: Jalankan:
//
//   npm run dev
//
// LANGKAH 7: Bersihkan:
//
//   npm uninstall express @types/node
//
// ============================================================

// Skrip ini hanya demonstrasi.
// Perintah di atas dijalankan di terminal, bukan di sini.

// ============================================================
// CONTOH: package.json yang akan terbentuk
// ============================================================
const packageJson = {
  name: "backend-saya",
  version: "1.0.0",
  description: "Backend API dengan Express dan Node.js",
  type: "module",
  scripts: {
    start: "node src/index.js",
    dev: "node --watch src/index.js",
    test: "node --test",
  },
  keywords: ["nodejs", "express", "api"],
  author: "Nama Kamu",
  license: "MIT",
  engines: {
    node: ">=22.9.0",
  },
  dependencies: {
    express: "^5.1.0",
  },
  devDependencies: {
    "@types/node": "^24.0.0",
  },
};

console.log("Contoh package.json yang akan terbentuk:");
console.log(JSON.stringify(packageJson, null, 2));

console.log("\n=== Perintah untuk dijalankan di terminal ===");
console.log("npm init -y");
console.log("npm pkg set type=module");
console.log("npm install express");
console.log("mkdir -p src");
console.log("npm run dev");
