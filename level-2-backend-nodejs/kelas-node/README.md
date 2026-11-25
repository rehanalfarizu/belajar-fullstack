# Kelas Backend Node.js + SQL

> **Status: kerangka.** Kelas ini akan diisi dengan pola yang sama seperti
> [Kelas HTML](../../level-1-dasar-web/kelas-html/README.md) (setiap bab: `materi.md`, `contoh/`, `latihan/`,
> `kunci.md`) **sebelum** kamu sampai di sini. Langkah 6 di [MULAI-DI-SINI.md](../../MULAI-DI-SINI.md),
> setelah kelas TypeScript.

## Tujuan

Membuat server yang menyimpan data di database, punya login, dan menolak input yang salah.

## Rencana bab

| Bab | Isi |
|---|---|
| 01 | Node.js dan npm: menjalankan JavaScript di luar browser, modul, `package.json` |
| 02 | File dan path, membaca variabel lingkungan (`.env`) |
| 03 | HTTP tanpa framework: request, response, status code |
| 04 | Express: routing dan parameter |
| 05 | Middleware dan penanganan error |
| 06 | Validasi input (Zod) |
| 07 | SQL dasar dengan PostgreSQL: tabel, `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| 08 | SQL relasi: kunci asing, `JOIN`, agregasi |
| 09 | Node + PostgreSQL: query berparameter, transaksi |
| 10 | Autentikasi: hash password, sesi atau token |
| 11 | Otorisasi: siapa boleh melakukan apa |
| 12 | Menguji API secara otomatis |
| 13 | Struktur proyek: routes → controllers → services |
| 14 | **Proyek berkelanjutan:** perpustakaan |
| 15 | **Proyek latihan:** soal panjang dengan kunci |
| 16 | **Proyek mandiri:** brief nyata tanpa kunci |

## Proyek

- **Berkelanjutan (perpustakaan):** API perpustakaan: buku, anggota, peminjaman dan pengembalian dengan transaksi, login petugas. Katalog dari kelas JavaScript berpindah dari file JSON ke API ini.
- **Mandiri:** API stok dan penjualan untuk usaha yang sama: produk, transaksi, laporan harian dengan SQL.

## Bukti lulus

Dari folder kosong kamu bisa membuat REST API CRUD yang tersambung ke PostgreSQL, punya login, dan mengembalikan error yang jelas untuk input salah, diuji dengan Postman atau curl.

## Bahan sementara

Sampai kelas ini diisi, bahan lama ada di folder berikut. Setelah kelas ini selesai dibuat, isinya dipindah
ke bab-bab di atas dan folder lama dihapus.

- [`../materi-teori/`](../materi-teori/)
- [`../materi-praktikum/`](../materi-praktikum/)
- [`../tutorial/`](../tutorial/)
