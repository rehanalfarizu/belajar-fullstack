// ============================================================
// SOAL 02 — DESAIN API YANG BAIK
// Format error yang konsisten, versi API, dan pagination.
// ============================================================
// Install : npm install express cors
// Jalankan: node --env-file-if-exists=.env code/02-api-design.mjs
// ============================================================

import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

// Data post di memori
const posts = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: `Judul Post ${i + 1}`,
  content: `Konten post ke-${i + 1}. Ini contoh isi untuk demonstrasi.`,
  author: `Author ${(i % 3) + 1}`,
  authorId: (i % 3) + 1,
  status: i % 5 === 0 ? "draft" : "published",
  tags: ["tech", "news", "tutorial"].slice(i % 3, (i % 3) + 1),
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  updatedAt: new Date(Date.now() - i * 86400000).toISOString(),
}));

// ============================================================
// BAGIAN 1: FORMAT RESPONSE YANG BAKU
// ============================================================

// TODO 1: helper response error
// Bentuk: { error: { code: string, message: string, details?: any } }
// Pemakaian: res.status(400).json(errorResponse("VALIDATION_ERROR", "Email tidak valid"))
function errorResponse(code, message, details = null) {
  // TODO: kembalikan objek error yang baku
}

// TODO 2: helper response sukses
// Bentuk: { data: any, meta?: { pagination?, timestamp? } }
// Pemakaian: res.status(200).json(successResponse(posts))
function successResponse(data, meta = null) {
  // TODO: kembalikan objek sukses, dengan timestamp di meta
}

// TODO 3: helper response "dibuat"
// Bentuk: { data: any, message: string }
// Pemakaian: res.status(201).json(createdResponse(newPost))
function createdResponse(data, message = "Data berhasil dibuat") {
  // TODO: kembalikan objek berisi data dan message
}

// ============================================================
// BAGIAN 2: PAGINATION
// ============================================================

// TODO 4: helper pagination
// Masukan: page (default 1), limit (default 10), totalItems
// Keluaran: { page, limit, totalItems, totalPages, hasNextPage, hasPrevPage }
function getPagination(page, limit, totalItems) {
  // TODO: hitung totalPages (Math.ceil)
  // TODO: hitung hasNextPage (page < totalPages)
  // TODO: hitung hasPrevPage (page > 1)
  // TODO: kembalikan objek pagination
}

// ============================================================
// BAGIAN 3: ROUTE BERVERSI (v1)
// ============================================================

const BASE_URL = "/api/v1";

// TODO 10 ada di bawah, tapi route /search HARUS didaftarkan sebelum
// /posts/:id. Kalau tidak, "search" dianggap sebagai :id.

// TODO 5: GET /api/v1/posts — daftar post dengan pagination
app.get(`${BASE_URL}/posts`, (req, res) => {
  // TODO: baca query page (default 1) dan limit (default 10, maksimal 100)
  // Catatan Express 5: req.query hanya bisa dibaca. Simpan hasil olahanmu di
  // variabel baru, jangan menulis ulang req.query.
  // TODO: potong array: start = (page-1)*limit, end = start+limit
  // TODO: pakai getPagination untuk meta pagination
  // TODO: kembalikan { data: [...], meta: { pagination: {...} } }
});

// TODO 6: GET /api/v1/posts/:id — satu post
app.get(`${BASE_URL}/posts/:id`, (req, res) => {
  // TODO: ambil id, cari post
  // TODO: tidak ketemu -> 404 dengan errorResponse
  // TODO: kembalikan successResponse berisi post
});

// TODO 7: POST /api/v1/posts — buat post
app.post(`${BASE_URL}/posts`, (req, res) => {
  // TODO: validasi body: title (wajib, min 3), content (wajib, min 10),
  //       author (wajib), tags (opsional, array)
  // TODO: validasi dengan logika sendiri (JavaScript biasa, belum pakai Zod)
  // TODO: validasi gagal -> 400 dengan errorResponse beserta details
  // TODO: buat post: id (lanjut dari jumlah data), status "draft",
  //       createdAt/updatedAt waktu sekarang
  // TODO: simpan ke array posts
  // TODO: kembalikan 201 dengan createdResponse
});

// TODO 8: PUT /api/v1/posts/:id — ubah post
app.put(`${BASE_URL}/posts/:id`, (req, res) => {
  // TODO: cari post berdasarkan id
  // TODO: tidak ketemu -> 404
  // TODO: validasi: title (opsional, min 3 kalau ada), content (opsional,
  //       min 10 kalau ada), status (opsional, hanya "draft" atau "published")
  // TODO: ubah hanya field yang dikirim
  // TODO: perbarui updatedAt
  // TODO: kembalikan successResponse berisi post yang sudah diubah
});

// TODO 9: DELETE /api/v1/posts/:id — hapus post
app.delete(`${BASE_URL}/posts/:id`, (req, res) => {
  // TODO: cari index berdasarkan id
  // TODO: tidak ketemu -> 404
  // TODO: hapus dari array
  // TODO: kembalikan successResponse dengan { message: "Post dihapus" }
});

// ============================================================
// BAGIAN 4: CARI DAN FILTER
// ============================================================

// TODO 10: GET /api/v1/posts/search?q=kata&status=draft
// - Cari q di title (tidak peka huruf besar/kecil)
// - Filter status kalau dikirim
// - Pakai pagination
// Response: { data: [...], meta: { pagination: {...}, query: {...} } }
// Pindahkan route ini ke ATAS route /posts/:id (lihat catatan di Bagian 3).
app.get(`${BASE_URL}/posts/search`, (req, res) => {
  // TODO: baca q dan status dari query
  // TODO: saring array posts:
  //   - title mengandung q (kalau q ada)
  //   - status sama (kalau status ada)
  // TODO: kembalikan hasil yang sudah disaring + dipotong per halaman
});

// ============================================================
// BAGIAN 5: CATATAN VERSI API
// Kapan membuat v2?
// - Ada perubahan yang merusak klien lama (bentuk response berubah, field
//   dihapus, perilaku berubah).
// - Endpoint v1 jangan diubah (klien lama harus tetap jalan).
// - v2 dibuat sebagai kelompok route terpisah.

// ============================================================
// HEALTH CHECK
// ============================================================
app.get("/api/health", (req, res) => {
  res.json(successResponse({ version: "v1", status: "ok" }));
});

// MENYALAKAN SERVER
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server desain API: http://localhost:${PORT}`);
  console.log(`Base URL: ${BASE_URL}`);
});
