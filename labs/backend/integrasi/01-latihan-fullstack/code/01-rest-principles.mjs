// ============================================================
// SOAL 01 — PRINSIP REST
// Server Express: contoh desain URL yang salah vs yang benar.
// ============================================================
// Install : npm install express cors
// Jalankan: node --env-file-if-exists=.env code/01-rest-principles.mjs
//           (.env opsional; isinya PORT dan CLIENT_ORIGIN, lihat TUGAS.md)
// ============================================================

import express from "express";
import cors from "cors";

const app = express();
// CORS hanya untuk origin frontend-mu, bukan semua origin.
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

// Data di memori (hilang saat server dimatikan).
const users = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "user" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "user" },
];

const posts = [
  { id: 1, title: "Post Pertama", content: "Halo dunia", authorId: 1 },
  { id: 2, title: "Post Kedua", content: "Express itu enak", authorId: 2 },
];

// ============================================================
// BAGIAN A: PELANGGARAN — endpoint ini melanggar prinsip REST.
// Tebak dulu apa yang salah dan kenapa, sebelum membaca Bagian B.
// ============================================================

// ❌ PELANGGARAN 1: kata kerja di URL + method salah
// app.get("/api/getAllUsers", (req, res) => {
//   res.json(users);
// });

// ❌ PELANGGARAN 2: kata kerja di URL
// app.post("/api/createUser", (req, res) => { ... });

// ❌ PELANGGARAN 3: menghapus lewat GET
// app.get("/api/deleteUser/1", (req, res) => { ... });

// ❌ PELANGGARAN 4: kata kerja di URL
// app.put("/api/updateUser/1", (req, res) => { ... });

// ============================================================
// BAGIAN B: IMPLEMENTASI REST YANG BENAR
// ============================================================

// TODO 1: GET /api/users — daftar user (dengan pagination)
app.get("/api/users", (req, res) => {
  // TODO: baca ?page= dan ?limit= (default page=1, limit=10)
  // TODO: potong array users sesuai halaman
  // TODO: kembalikan { data: [...], pagination: { page, limit, total, totalPages } }
});

// TODO 2: GET /api/users/:id — satu user berdasarkan id
app.get("/api/users/:id", (req, res) => {
  // TODO: ambil id dari req.params (ingat: tipenya string)
  // TODO: cari user dengan id itu
  // TODO: tidak ketemu -> 404 dengan { error: "User tidak ditemukan" }
  // TODO: ketemu -> { data: user }
});

// TODO 3: POST /api/users — buat user baru
app.post("/api/users", (req, res) => {
  // Express 5: req.body bernilai undefined kalau request tidak membawa JSON.
  // Pakai `req.body ?? {}` sebelum destructuring supaya server tidak crash.
  // TODO: validasi name (wajib), email (wajib + format), role (opsional)
  // TODO: email sudah terdaftar -> 409 Conflict
  // TODO: buat objek user dengan id (Date.now())
  // TODO: simpan ke array users
  // TODO: kembalikan 201 berisi user baru
});

// TODO 4: PUT /api/users/:id — ganti/ubah user
app.put("/api/users/:id", (req, res) => {
  // TODO: ambil id dari req.params
  // TODO: cari index user
  // TODO: tidak ketemu -> 404
  // TODO: validasi body (minimal salah satu: name, email, role)
  // TODO: kalau email berubah, cek tidak bentrok dengan user lain
  // TODO: ubah user (id tidak boleh berubah)
  // TODO: kembalikan 200 berisi user yang sudah diubah
});

// TODO 5: DELETE /api/users/:id — hapus user
app.delete("/api/users/:id", (req, res) => {
  // TODO: ambil id dari req.params
  // TODO: cari index user
  // TODO: tidak ketemu -> 404
  // TODO: hapus dari array (splice)
  // TODO: kembalikan 200 dengan { message: "User berhasil dihapus" }
});

// ============================================================
// BONUS: resource bersarang
// TODO 6: GET /api/users/:userId/posts — semua post milik satu user
// Response: { data: [posts...] } yang authorId-nya sama dengan userId
// User tidak ada -> 404
//
// TODO 7: GET /api/posts/:id — satu post beserta info penulisnya
// Response: { data: { ...post, author: { id, name, email } } }
// Post tidak ada -> 404

// ============================================================
// BAGIAN C: LATIHAN STATUS CODE
// TODO 8: periksa setiap endpoint di atas memakai kode yang tepat:
//   200 OK                    — GET, PUT, DELETE yang berhasil
//   201 Created               — POST yang berhasil
//   400 Bad Request           — validasi gagal
//   404 Not Found             — resource tidak ada
//   409 Conflict              — email sudah terdaftar
//   500 Internal Server Error — error yang tidak terduga

// ============================================================
// HEALTH CHECK
// ============================================================
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ============================================================
// MENYALAKAN SERVER
// ============================================================
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server prinsip REST: http://localhost:${PORT}`);
  console.log("Endpoint yang bisa diuji:");
  console.log("  GET    /api/users          -> daftar user");
  console.log("  GET    /api/users/:id      -> satu user");
  console.log("  POST   /api/users          -> buat user");
  console.log("  PUT    /api/users/:id      -> ubah user");
  console.log("  DELETE /api/users/:id      -> hapus user");
});
