# Bab 14. Proyek: API Perpustakaan

> Prasyarat: bab 1–13, dan proyek perpustakaan Kelas JavaScript
> ([bab 16](../../../../projects/beginner/perpustakaan-javascript/materi.md)).

Di Kelas JavaScript, website perpustakaanmu membaca data dari `data/buku.json`, dan semua `fetch` ada di
satu modul `api.mjs`. Sekarang file itu diganti dengan **server sungguhan**: data di PostgreSQL, ada login,
aturan peminjaman, dan laporan untuk petugas. Di Kelas React, API ini yang akan dipakai sebagai backend.

Proyek ini menggabungkan semua bab sebelumnya. Uji otomatis untuk setiap tahap sudah disiapkan. Tugasmu
menulis kode sampai semua uji lulus.

## Persiapan

Folder kerja: [`latihan/perpustakaan-api/`](latihan/perpustakaan-api/).

```
perpustakaan-api/
├── README.md
├── src/
│   ├── server.mjs              sudah jadi
│   ├── app.mjs                 kerangka: /kesehatan dan penangan error
│   ├── bersama/
│   │   ├── db.mjs              pool + transaksi(kerja), sudah jadi
│   │   ├── error.mjs           ErrorHttp, sudah jadi
│   │   └── password.mjs        dari bab 10, sudah jadi
│   ├── auth/                   kosong, kamu yang mengisi
│   ├── buku/
│   ├── anggota/
│   ├── peminjaman/
│   └── laporan/
└── uji/                        uji setiap tahap, jangan diubah
```

```bash
npm run seed
npm run uji -- bab-14-proyek-perpustakaan/latihan/perpustakaan-api/uji/1-buku.test.mjs
```

Saat ini hanya uji `/kesehatan` yang lulus. Commit sebelum mulai, lalu commit setiap selesai satu tahap.

## Spesifikasi

Semua respons JSON. Error selalu berbentuk `{ "error": "pesan" }` (boleh ditambah `detail`). Login lewat
cookie `token` atau header `Authorization: Bearer`.

### Tahap 1: Buku (bab 4–9, 13)

| Method dan path | Siapa | Keterangan |
|---|---|---|
| `GET /buku` | semua | Query: `cari` (judul atau penulis, tanpa beda huruf besar), `kategori`, `tersedia` (`true`/`false`), `halaman` (bawaan 1), `per` (bawaan 10, maks 50). Respons `{ data, halaman, per, total }`, urut judul. Query salah → 400. |
| `GET /buku/:id` | semua | 404 kalau tidak ada, 400 kalau id bukan angka |
| `POST /buku` | petugas | Body `{ judul, penulis, kategori, tahun?, stok }` → 201 |
| `PATCH /buku/:id` | petugas | Sebagian field. Body kosong → 400. `id` di body diabaikan. |
| `DELETE /buku/:id` | petugas | 204. Masih punya riwayat peminjaman → 409 `"Buku masih punya riwayat peminjaman"`. |

Tahap 1 sudah butuh `wajibLogin` dan `izinkan` untuk tiga rute terakhir. Buat `auth/auth.middleware.mjs`
lebih dulu (bab 10 Level 3 dan bab 11 Level 1). Rute login-nya baru di tahap 2.

### Tahap 2: Autentikasi (bab 10)

| Method dan path | Keterangan |
|---|---|
| `POST /auth/login` | `{ email, password }` → `{ id, nama, peran }` + cookie `token` HttpOnly. Email tidak peka huruf besar. Gagal → 401 `"Email atau password salah"`. |
| `POST /auth/logout` | Hapus cookie, 204 |
| `GET /auth/saya` | `{ id, nama, peran, anggotaId }`. Belum login → 401 `"Belum login"`. |

### Tahap 3: Anggota (bab 9, 11)

| Method dan path | Siapa | Keterangan |
|---|---|---|
| `GET /anggota` | petugas | `[{ id, nama, nim, prodi, pinjamanAktif }]` urut id |
| `POST /anggota` | petugas | `{ nama, nim, prodi }` → 201 `{ id, nama, nim, prodi }`. NIM ganda → 409 `"NIM sudah terdaftar"`. |

### Tahap 4: Peminjaman (bab 9, 11, 13)

| Method dan path | Siapa | Keterangan |
|---|---|---|
| `GET /peminjaman` | login | Petugas: semua. Anggota: miliknya. Query `status`: `dipinjam`, `terlambat`, `selesai`. Item: `{ id, anggota: { id, nama }, buku: { id, judul }, tanggalPinjam, jatuhTempo, tanggalKembali, status }`, urut id. |
| `GET /peminjaman/:id` | login | Milik orang lain (bagi anggota) → 404 |
| `POST /peminjaman` | login | Petugas: `{ anggotaId, bukuId }` (anggotaId wajib). Anggota: `{ bukuId }`, selalu untuk dirinya sendiri. → 201 `{ id, anggotaId, bukuId, tanggalPinjam, jatuhTempo }` |
| `POST /peminjaman/:id/kembali` | petugas | → `{ id, tanggalKembali, terlambatHari, denda }` |

Aturan: jatuh tempo 7 hari; paling banyak 3 pinjaman aktif per anggota (409 `"Batas pinjam tercapai"`);
stok 0 → 409 `"Stok habis"`; anggota/buku tidak ada → 404 (`"Anggota tidak ditemukan"`, `"Buku tidak
ditemukan"`); sudah dikembalikan → 409; denda Rp1.000 per hari terlambat, maksimal Rp20.000. Pinjam dan
kembali masing-masing dalam satu transaksi, dan tetap benar walau ada permintaan bersamaan.

Status: `selesai` kalau sudah dikembalikan, `terlambat` kalau belum dan jatuh tempo sudah lewat,
`dipinjam` untuk sisanya.

### Tahap 5: Laporan

`GET /laporan/ringkasan` (petugas) → `{ judul, stok, dipinjam, terlambat, anggota }`: jumlah judul, total
stok tersedia, jumlah peminjaman belum kembali, yang terlambat, dan jumlah anggota.

## Saran urutan kerja

1. `bersama/validasi.mjs`: satu middleware `validasi({ body, query, params })` (bab 6 Level 3), dipakai
   di semua rute.
2. Tahap 1: mulai dari `GET /buku/:id`, lalu `GET /buku` tanpa filter, lalu satu filter demi satu. Untuk
   menyusun `WHERE` dari filter yang ada saja, kumpulkan potongan syarat dan nilainya di dua array.
3. Setiap fitur: repository dulu, lalu service, lalu routes (bab 13).
4. Tahap 4 paling berat. Tulis dulu daftar langkah `pinjam` di kertas, dalam urutan pemeriksaannya.
5. Jalankan uji tahap yang sedang dikerjakan saja. Setelah selesai, jalankan semua untuk memastikan tidak
   ada yang rusak.

## Menyambungkan ke website perpustakaan (opsional, sangat disarankan)

Buka proyek Kelas JavaScript bab 16 dan ubah **hanya** `js/api.mjs` supaya mengambil data dari
`http://localhost:3000/buku?per=50` (ambil `.data` dari respons). Karena website (Live Server, port 5500)
dan API (port 3000) berbeda alamat, browser memblokir permintaan itu kecuali API mengizinkannya (**CORS**).
Tambahkan middleware yang memasang header `Access-Control-Allow-Origin` untuk alamat Live Server. Lihat
`izinkanFrontend` di kunci kalau buntu.

Kalau hanya `api.mjs` yang perlu diubah, desain modulmu di Kelas JavaScript sudah benar.

## Bukti selesai

- [ ] `npm run uji -- bab-14-proyek-perpustakaan/latihan/perpustakaan-api/uji/` lulus semua (5 file).
- [ ] Tidak ada template string berisi nilai dari pengguna di SQL mana pun.
- [ ] Setiap fitur terbagi menjadi routes, service (kalau ada aturan), dan repository.
- [ ] Bisa menjelaskan dengan kata-kata sendiri: alur `POST /peminjaman` dari request sampai `COMMIT`,
  dan kenapa 5 permintaan bersamaan tidak membuat stok negatif.
- [ ] (Opsional) Website perpustakaan Kelas JavaScript memakai API ini.

Kunci ada di [kunci.md](kunci.md). Buka hanya setelah satu tahap lulus, untuk membandingkan cara.

## Belum dibahas di kelas ini

Kelas ini sengaja memakai JavaScript dan menunda beberapa hal supaya kamu fokus pada konsep backend:

- **TypeScript:** proyek ini dipindah ke TypeScript di
  [Kelas Fullstack](../../integrasi/README.md) bab 00. Uji yang sudah
  ada menjadi jaring pengaman saat pindah.
- **Migrasi database:** sekarang skema dibuat dari satu file SQL saat seed. Mengubah tabel tanpa
  kehilangan data dipelajari di Kelas Fullstack bab 08.
- **Logger terstruktur:** sekarang error hanya dicetak dengan `console.error`. Log yang bisa dicari dan
  *request id* dipelajari di [Kelas Expert](../../../08-software-engineering/lanjutan/README.md) bab 06.

Kunci juga memakai tiga pengaman login yang tidak diuji (hash palsu, pembatas laju, gagal cepat saat env
kurang). Alasannya ada di bagian "Pengaman login" di kunci.
