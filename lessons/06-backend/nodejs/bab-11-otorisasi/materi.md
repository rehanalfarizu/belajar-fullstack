# Bab 11. Otorisasi: Peran dan Kepemilikan

> Prasyarat: [Bab 10](../bab-10-autentikasi/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Setelah tahu **siapa** yang meminta, server harus memutuskan **boleh atau tidak**. Dua jenis aturan:

| Jenis | Pertanyaan | Contoh |
|---|---|---|
| Berdasarkan **peran** | Apakah orang dengan peran ini boleh melakukan ini? | Hanya petugas yang boleh menambah buku |
| Berdasarkan **kepemilikan** | Apakah data ini miliknya? | Anggota hanya boleh melihat peminjamannya sendiri |

## 11.1 401 atau 403

| Status | Arti | Kapan |
|---|---|---|
| **401** Unauthorized | "Aku tidak tahu kamu siapa" | Belum login, token salah atau kedaluwarsa |
| **403** Forbidden | "Aku tahu kamu siapa, tapi kamu tidak boleh" | Anggota membuka laporan petugas |

Namanya membingungkan (401 seharusnya bernama *Unauthenticated*), tapi aturan pemakaiannya baku.

## 11.2 Middleware peran dan filter kepemilikan

`contoh/auth.mjs` berisi `wajibLogin` versi lengkap dari bab 10 Level 3. Middleware ini memuat pengguna
dari database ke `req.pengguna`.

Kode: `contoh/app.mjs`

```js
import express from "express";
import cookieParser from "cookie-parser";
import { pool } from "./db.mjs";
import { wajibLogin } from "./auth.mjs";

export const app = express();
app.use(cookieParser());

function izinkan(...peranBoleh) {
  return (req, res, next) => {
    if (!peranBoleh.includes(req.pengguna.peran)) {
      return res.status(403).json({ error: "Tidak punya akses" });
    }
    next();
  };
}

// Hanya petugas
app.get("/laporan/stok", wajibLogin, izinkan("petugas"), async (req, res) => {
  const { rows } = await pool.query("SELECT kategori, sum(stok)::int AS stok FROM buku GROUP BY kategori ORDER BY kategori");
  res.json(rows);
});

// Siapa pun yang login, tapi hanya melihat miliknya sendiri
app.get("/peminjaman/saya", wajibLogin, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT p.id, b.judul FROM peminjaman p JOIN buku b ON b.id = p.buku_id
     WHERE p.anggota_id = $1 ORDER BY p.id`,
    [req.pengguna.anggotaId],
  );
  res.json(rows);
});
```

### Hasilnya

Server dijalankan dari folder `lessons/06-backend/nodejs`: `node --env-file=.env bab-11-otorisasi/contoh/server.mjs`. Token
dibuat dengan `contoh/buat-token.mjs` (pengguna 1 = petugas Dewi, 2 = anggota Sari). Kalau mencoba sendiri
dari folder `contoh`, tulis `node --env-file=../../.env buat-token.mjs 2 anggota` supaya `JWT_SECRET` terbaca.

```
$ curl localhost:3000/laporan/stok -H "cookie: token=$(node buat-token.mjs 2 anggota)"
{"error":"Tidak punya akses"}

$ curl localhost:3000/laporan/stok -H "cookie: token=$(node buat-token.mjs 1 petugas)"
[{"kategori":"fiksi","stok":7},{"kategori":"nonfiksi","stok":9},{"kategori":"teknologi","stok":3}]

$ curl localhost:3000/peminjaman/saya -H "cookie: token=$(node buat-token.mjs 2 anggota)"
[{"id":1,"judul":"Laskar Pelangi"},{"id":2,"judul":"Sapiens"},{"id":10,"judul":"Atomic Habits"}]

$ curl localhost:3000/laporan/stok
{"error":"Belum login"}
```

- `wajibLogin` **selalu** dipasang sebelum `izinkan`, karena `izinkan` butuh `req.pengguna`.
- Kepemilikan tidak bisa diperiksa dengan middleware umum, karena tergantung datanya. Caranya: **saring
  query** dengan id pengguna (`WHERE p.anggota_id = $1`), bukan mengambil semua lalu menyaring di Node.
- `anggotaId` diambil dari `req.pengguna` (dari database), **bukan** dari body atau query. Kalau API
  menerima `?anggotaId=3`, siapa pun bisa mengganti angkanya.

## 11.3 IDOR: celah paling umum di API

*Insecure Direct Object Reference*: API yang menerima id dari pengguna tanpa memeriksa kepemilikan.

```js
// SALAH: Sari bisa membuka /peminjaman/4 milik Dodi hanya dengan mengganti angka
app.get("/peminjaman/:id", wajibLogin, async (req, res) => {
  const { rows: [p] } = await pool.query("SELECT * FROM peminjaman WHERE id = $1", [req.params.id]);
  res.json(p);
});
```

Perbaikannya: tambahkan syarat pemilik di query yang sama. Petugas boleh melihat semua, anggota hanya
miliknya. Data milik orang lain dijawab **404**, bukan 403. Jawaban 403 sudah membocorkan informasi
"peminjaman nomor 4 ada". Untuk data yang memang terbuka (ulasan buku bisa dibaca semua orang, tapi hanya
pemiliknya yang boleh mengubah), 403 adalah jawaban yang jujur.

## 11.4 Di mana aturan dicek

Aturan akses **selalu** dicek di backend. Menyembunyikan tombol "Hapus" di React (Kelas React) hanya untuk
kenyamanan. Siapa pun bisa mengirim `DELETE` lewat `curl` tanpa melihat tombolnya.

## Kesalahan umum

- `izinkan` tanpa `wajibLogin` di depannya, sehingga error karena `req.pengguna` tidak ada.
- Menerima id pemilik dari body/query (`anggotaId` dari pengguna).
- IDOR: mengambil data berdasarkan id tanpa syarat pemilik.
- 403 untuk data privat milik orang lain (membocorkan keberadaannya).
- Hanya menyembunyikan tombol di frontend.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-11-otorisasi/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Cari IDOR

Tidak ada kode, jawab di `latihan/jawaban.md`.

Buka kunci-kode bab 9 Level 3 (`03-pinjam.mjs`). Kalau API itu dibuka untuk umum dengan `wajibLogin`, sebutkan di `jawaban.md` semua cara seorang anggota bisa merugikan anggota lain, dan bagaimana memperbaikinya.

**Selesai kalau:**
- [ ] Menemukan minimal dua celah (petunjuk: `anggotaId` dari body, dan `/kembali` untuk peminjaman siapa saja).

### Level 1: Middleware izinkan

File: [`latihan/01-izinkan.mjs`](latihan/01-izinkan.mjs), [`latihan/01-izinkan.test.mjs`](latihan/01-izinkan.test.mjs)

Export `izinkan(...peran)` yang mengembalikan middleware: `req.pengguna` tidak ada → 401 `{ "error": "Belum login" }`; perannya tidak termasuk → 403 `{ "error": "Tidak punya akses" }`; selain itu `next()`. Uji memasang middleware ini di app kecil yang mengisi `req.pengguna` dari header `x-uji-peran`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Peminjaman: semua, milik sendiri, dan IDOR

File: [`latihan/02-peminjaman.mjs`](latihan/02-peminjaman.mjs), [`latihan/02-peminjaman.test.mjs`](latihan/02-peminjaman.test.mjs)

Export `app` (pakai `cookieParser`, `wajibLogin` dari `./auth.mjs`, dan `izinkan` dari Level 1). `GET /peminjaman`: petugas melihat semua, anggota hanya miliknya, pengguna tanpa `anggotaId` → `[]`. Setiap item `{ id, anggota, judul, tanggalPinjam, jatuhTempo, tanggalKembali }` (`anggota` = nama), urut id. `GET /peminjaman/:id`: milik orang lain bagi anggota → 404 `{ "error": "Peminjaman tidak ditemukan" }`. `POST /peminjaman/:id/kembali`: hanya petugas (anggota → 403); isi `tanggal_kembali = CURRENT_DATE` dan kembalikan item yang sama bentuknya; sudah dikembalikan → 409.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Ulasan dengan aturan pemilik

File: [`latihan/03-ulasan.mjs`](latihan/03-ulasan.mjs), [`latihan/03-ulasan.test.mjs`](latihan/03-ulasan.test.mjs)

Tabel `ulasan` (bab 8 Level 3) dibuat uji dari `latihan/ulasan.sql`, sudah berisi ulasan Sari untuk buku 1 dan Dodi untuk buku 3. Export `app` dengan: `GET /buku/:id/ulasan` (terbuka tanpa login) → `[{ id, nama, nilai, komentar }]` urut id; `POST /buku/:id/ulasan` (body `{ nilai, komentar? }`, nilai 1–5) hanya untuk peran anggota (petugas → 403 `{ "error": "Hanya anggota yang bisa mengulas" }`), buku tidak ada → 404, sudah pernah mengulas → 409 → berhasil 201 `{ id, bukuId, nilai, komentar }`; `PATCH /ulasan/:id` hanya pemiliknya (lainnya → 403 `{ "error": "Bukan ulasan milikmu" }`), hanya `nilai` dan `komentar` yang bisa diubah; `DELETE /ulasan/:id` pemilik atau petugas → 204, lainnya → 403. Ulasan tidak ada → 404.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- 401 = belum dikenal, 403 = dikenal tapi tidak boleh.
- Peran → middleware `izinkan(...)`. Kepemilikan → syarat di query, dengan id dari `req.pengguna`.
- Data privat milik orang lain → 404. Data terbuka yang bukan miliknya → 403.

Berikutnya: [Bab 12. Menguji API](../bab-12-menguji-api/materi.md)
