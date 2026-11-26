# Bab 12. Proyek: Perpustakaan React

> Prasyarat: bab 1–11, dan proyek API perpustakaan Kelas Node
> ([bab 14](../../../level-2-backend-nodejs/kelas-node/bab-14-proyek-perpustakaan/materi.md)).

Website perpustakaan dari Kelas HTML, CSS, dan JavaScript sekarang dibangun ulang dengan React, dan datanya
diambil dari API buatanmu sendiri di Kelas Node. Setelah proyek ini, kamu punya aplikasi *fullstack*
lengkap: frontend, backend, dan database, semuanya kamu tulis sendiri.

## Persiapan

Folder kerja: [`latihan/perpustakaan-react/`](latihan/perpustakaan-react/).

```
perpustakaan-react/
├── index.html, vite.config.js   sudah jadi (proxy /api → localhost:3000)
├── src/
│   ├── main.jsx                 sudah jadi: BrowserRouter + App
│   ├── App.jsx                  kerangka
│   ├── api.js                   kerangka: semua fetch di sini
│   ├── hooks.js                 useAmbil dari bab 9, sudah jadi
│   ├── gaya.css                 gaya dasar, ubah sesukamu
│   ├── halaman/                 kosong
│   └── komponen/                kosong
└── uji/                         uji setiap tahap, jangan diubah
```

Menjalankan: lihat [`latihan/perpustakaan-react/README.md`](latihan/perpustakaan-react/README.md). API Kelas Node dinyalakan di satu
terminal, `npm run proyek` di terminal lain, lalu buka `http://localhost:5173`. Kalau API-mu di bab 14 belum
selesai, pakai kuncinya: `node --env-file=.env bab-14-proyek-perpustakaan/kunci-kode/perpustakaan-api/src/server.mjs`.

Akun untuk mencoba: `sari@perpus.test` / `sari12345` (anggota) dan `petugas@perpus.test` / `petugas123`.

**Proxy:** di browser, frontend memanggil `/api/buku`. Vite meneruskannya ke `http://localhost:3000/buku`.
Bagi browser, frontend dan API berada di alamat yang sama (`localhost:5173`), jadi cookie login terkirim
otomatis dan tidak perlu CORS. Saat online (Kelas Fullstack), tugas ini dikerjakan server.

**Satu aturan untuk uji:** semua halaman memanggil API lewat `import * as api from "../api.js"` lalu
`api.daftarBuku(...)`. Uji mengganti fungsi-fungsi itu dengan tiruan, sehingga uji tidak butuh API menyala.

## Tahap 1: `api.js`

```bash
npm run uji -- bab-12-proyek-perpustakaan/latihan/perpustakaan-react/uji/1-api
```

| Fungsi | Permintaan |
|---|---|
| `minta(path, { method, body })` | `fetch("/api" + path)`. Kalau ada `body`, kirim sebagai JSON dengan header `content-type`. Respons 204 → `null`. Respons tidak `ok` → lempar `Error` dengan pesan dari `{ error }` server dan properti `status`. |
| `daftarBuku(query)` | `GET /api/buku?...`, hanya parameter yang terisi |
| `detailBuku(id)` | `GET /api/buku/:id` |
| `masuk(email, password)` | `POST /api/auth/login` |
| `keluar()` | `POST /api/auth/logout` |
| `saya()` | `GET /api/auth/saya` |
| `pinjam(data)` | `POST /api/peminjaman` |
| `daftarPeminjaman(status)` | `GET /api/peminjaman?status=...` (tanpa query kalau kosong) |
| `kembalikan(id)` | `POST /api/peminjaman/:id/kembali` |
| `ringkasan()` | `GET /api/laporan/ringkasan` |

Ini versi React dari `api.mjs` di Kelas JavaScript bab 16.

## Tahap 2: Katalog (`/`)

- Tabel judul (tautan ke `/buku/:id`), penulis, dan `Lencana` stok, dengan `<caption>` `3 buku` (dari `total`).
- Keadaan memuat (`Memuat katalog...`), error (`Gagal memuat: <pesan>` + `Coba lagi`), dan kosong (`Tidak ada
  buku yang cocok.`).
- Form pencarian (`role="search"`) dengan input `Cari judul atau penulis` dan tombol `Cari`, select `Kategori`.
  Filter dan halaman disimpan di **alamat** (`/?cari=andrea&kategori=fiksi&halaman=2`), bukan state. Parameter
  kosong dan `halaman=1` tidak ditulis. Mengubah filter kembali ke halaman 1.
- `api.daftarBuku({ cari, kategori, halaman, per: 10 })`.
- Navigasi halaman: `Sebelumnya`, `Halaman 1 dari 2`, `Berikutnya`, dengan tombol nonaktif di ujung.

## Tahap 3: Detail (`/buku/:id`)

- Heading judul, `penulis · tahun · kategori`, lencana stok, `document.title` = `<judul> · Perpustakaan`.
- Respons 404 → heading `Buku tidak ditemukan`.
- Belum login: tautan `Masuk untuk meminjam`. Anggota: tombol `Pinjam buku ini` (nonaktif kalau stok 0) yang
  memanggil `api.pinjam({ bukuId })`, lalu `Berhasil dipinjam. Jatuh tempo <tanggal>.` (status) atau pesan
  error server (alert). Petugas: tanpa tombol.

## Tahap 4: Masuk dan sesi

- Context pengguna (bab 8): saat aplikasi dibuka, panggil `api.saya()` untuk memulihkan sesi (cookie masih
  ada). Error 401 berarti belum login.
- Header: tautan `Katalog`, `Pinjaman` (kalau login), `Laporan` (petugas), dan `Halo, <nama>` + `Keluar`, atau
  tautan `Masuk`. Navigasi di `<nav aria-label="Utama">`.
- `/masuk`: form `Email`, `Kata sandi`, tombol `Masuk`. Gagal → alert pesan server. Berhasil → kembali ke
  halaman yang tadi ingin dibuka, atau `/`.
- Komponen `WajibMasuk` untuk halaman yang butuh login: belum login → arahkan ke `/masuk` (`<Navigate>`),
  peran salah → alert `Halaman ini khusus petugas.`

## Tahap 5: Pinjaman, laporan, 404

- `/pinjaman`: heading `Pinjaman saya` (anggota) atau `Semua peminjaman` (petugas). Select `Status` (Semua,
  Dipinjam, Terlambat, Selesai) yang memanggil `api.daftarPeminjaman(status)`. Tabel Judul, Jatuh tempo,
  Status; petugas juga kolom Anggota dan tombol `Kembalikan <judul>` untuk yang belum selesai. Setelah
  dikembalikan: `<judul> dikembalikan. Denda Rp 9.000.` (format Rupiah dengan `Intl.NumberFormat`) atau
  `Tanpa denda.`, lalu muat ulang daftar.
- `/laporan` (petugas): ringkasan dari `api.ringkasan()` dalam `<dl>`.
- Alamat lain: heading `Halaman tidak ditemukan`.

## Saran urutan kerja

1. Tahap 1 dulu sampai lulus, karena semua halaman bergantung padanya.
2. Buat `komponen/TataLetak.jsx` dan rute di `App.jsx`, lalu satu halaman per tahap.
3. Setelah setiap tahap lulus uji, **coba di browser dengan API sungguhan**. Uji memakai tiruan; browser
   membuktikan semuanya benar-benar tersambung. Buka tab Network dan lihat permintaan ke `/api/...`.
4. Komponen yang dipakai beberapa halaman (lencana, tampilan memuat/error) dipisah ke `komponen/`.

## Bukti selesai

- [ ] `npm run uji -- bab-12-proyek-perpustakaan/latihan/perpustakaan-react` lulus semua (5 file).
- [ ] Berjalan dengan API Kelas Node: login sebagai Sari, pinjam buku, lihat di Pinjaman; login sebagai
  petugas, kembalikan buku itu, lihat laporan berubah.
- [ ] Tidak ada `fetch` di luar `api.js`. Tidak ada error atau peringatan di Console, kecuali 401 dari
  `/api/auth/saya` saat belum login (itu memang jawaban yang benar untuk "belum login").
- [ ] Semua bisa dipakai dengan keyboard, dan tampilannya nyaman di HP.
- [ ] Bisa menjelaskan: alur dari klik "Pinjam buku ini" sampai baris baru di tabel `peminjaman`, melewati
  React, `api.js`, proxy Vite, Express, service, dan PostgreSQL.

Kunci ada di [kunci.md](kunci.md). Jalankan kuncinya dengan `npm run proyek:kunci` untuk melihat hasil
akhirnya, tapi baru setelah mencoba sendiri.
