# Kelas Node.js + SQL

Langkah setelah [Kelas JavaScript](../../level-1-dasar-web/kelas-javascript/README.md) (TypeScript boleh
dikerjakan sebelum atau sesudah kelas ini). Di sini kamu membuat **backend**: server yang menyimpan data di
database, mengatur siapa boleh melakukan apa, dan diuji otomatis. Hasil akhirnya, API perpustakaan, menjadi
backend untuk Kelas React.

## Persiapan sekali saja

1. Node.js minimal v22.9 (`node --version`).
2. Dari folder ini: `npm install`.
3. Salin `.env.example` menjadi `.env`.
4. Nyalakan PostgreSQL dengan Docker (`docker compose up -d` dari root repo) dan isi data latihan: lihat [bab 7.1](bab-07-sql-dasar/materi.md). Bab 1–6 belum
   butuh database.

## Isi setiap bab

```
bab-09-node-dan-postgresql/
├── materi.md     1. baca: penjelasan, kode contoh, hasil asli saat kode dijalankan
├── contoh/       2. jalankan sendiri dan ubah-ubah
├── latihan/      3. kerjakan di sini
├── kunci.md      4. buka terakhir
└── kunci-kode/      (kunci yang panjang, dalam bentuk file)
```

Hampir semua latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder ini:

```bash
npm run uji -- bab-04-express-routing/latihan/                     # semua uji satu bab
npm run uji -- bab-04-express-routing/latihan/02-catatan.test.mjs  # satu soal
```

Kerjakan sampai semua uji lulus (✔). Jangan ubah file `.test.mjs`. Uji yang memakai database mengisi ulang
data latihan sendiri, jadi tidak masalah kalau datamu berantakan setelah mencoba-coba.

Semua kunci sudah dijalankan terhadap ujinya, dan semua "Hasilnya" di materi adalah output asli kode
contoh.

## Daftar bab

| Bab | Isi |
|---|---|
| [01. Node.js dan npm](bab-01-node-dan-npm/materi.md) | `process.argv`, kode keluar, modul, `package.json` |
| [02. File, path, environment](bab-02-file-path-dan-env/materi.md) | `fs/promises`, `path`, `.env`, rahasia |
| [03. HTTP tanpa framework](bab-03-http-tanpa-framework/materi.md) | request, response, status, `node:http` |
| [04. Express: routing](bab-04-express-routing/materi.md) | CRUD, `req.params`, `req.query`, 201/204/404 |
| [05. Middleware dan error](bab-05-middleware-dan-error/materi.md) | antrean middleware, 404, penangan error, `ErrorHttp` |
| [06. Validasi dengan Zod](bab-06-validasi-zod/materi.md) | skema, `safeParse`, `z.coerce` |
| [07. SQL dasar](bab-07-sql-dasar/materi.md) | PostgreSQL, `SELECT`, agregat, `INSERT`/`UPDATE`/`DELETE` |
| [08. SQL relasi](bab-08-sql-relasi/materi.md) | foreign key, `JOIN`, `LEFT JOIN`, `HAVING` |
| [09. Node.js + PostgreSQL](bab-09-node-dan-postgresql/materi.md) | pool, query berparameter, SQL injection, transaksi |
| [10. Autentikasi](bab-10-autentikasi/materi.md) | hash password, JWT, cookie HttpOnly |
| [11. Otorisasi](bab-11-otorisasi/materi.md) | peran, kepemilikan, 401 vs 403, IDOR |
| [12. Menguji API](bab-12-menguji-api/materi.md) | `node:test`, uji HTTP, mengukur kualitas uji |
| [13. Struktur proyek](bab-13-struktur-proyek/materi.md) | routes → service → repository, dependency injection |
| [14. Proyek: API perpustakaan](bab-14-proyek-perpustakaan/materi.md) | proyek berkelanjutan, 30 uji otomatis |
| [15. Proyek latihan](bab-15-proyek-latihan/materi.md) | soal-soal latihan lama + tantangan lanjutan |
| [16. Proyek mandiri](bab-16-proyek-mandiri/materi.md) | API kas dan stok untuk usaha nyata |

Waktu yang disarankan: bab 1–3 tiga hari, bab 4–6 satu minggu, bab 7–9 satu minggu, bab 10–13 satu
minggu, bab 14 satu minggu, bab 16 satu sampai dua minggu. Bab 15 dikerjakan sambil jalan.

## Bukti lulus

Tanpa melihat catatan, kamu bisa membuat API dengan satu tabel, login, dan aturan "hanya pemilik data yang
boleh mengubah", lengkap dengan uji, dalam satu hari. Dan kamu bisa menjelaskan kenapa
`` `WHERE id = ${id}` `` berbahaya dan bagaimana transaksi mencegah stok negatif.
