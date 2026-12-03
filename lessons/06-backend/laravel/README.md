# Kelas Backend Laravel

> **Status: kerangka.** Kelas ini akan diisi dengan pola yang sama seperti
> [Kelas HTML](../../05-frontend/html/README.md) (setiap bab: `materi.md`, `contoh/`, `latihan/`,
> `kunci.md`) **sebelum** kamu sampai di sini. Langkah 8 di [START-HERE.md](../../../START-HERE.md),
> setelah [Kelas Node](../nodejs/README.md) dan
> [Kelas React](../../05-frontend/react/README.md).

## Alat

Laravel Herd (PHP + Composer) dan PostgreSQL dari Docker (database `perpus_laravel`), tanpa XAMPP/Laragon.
Lihat [docs/computer-science/standar-lingkungan.md](../../../docs/computer-science/standar-lingkungan.md).

## Tujuan

Backend kedua. Konsepnya sudah kamu kuasai di Kelas Node (HTTP, SQL, validasi, autentikasi, pengujian),
jadi kelas ini fokus pada hal yang berbeda: bahasa PHP, konvensi Laravel, dan alat bawaannya. Setiap bab
dibuka dengan tabel "di Node begini, di Laravel begini" supaya yang dipelajari hanya bedanya.

## Rencana bab

| Bab | Isi |
|---|---|
| 01 | PHP untuk yang sudah bisa JavaScript: tipe, array asosiatif, class, `null` |
| 02 | Memasang Laravel, struktur folder, `php artisan` |
| 03 | Routing, controller, dan middleware |
| 04 | Migration dan Eloquent: relasi, *mass assignment*, masalah N+1 |
| 05 | Validasi dengan Form Request |
| 06 | API Resource: mengikuti kontrak API perpustakaan dari Kelas Node |
| 07 | Autentikasi dengan Sanctum (cookie untuk SPA) dan otorisasi dengan Policy |
| 08 | Blade untuk halaman petugas |
| 09 | Menguji dengan Pest |
| 10 | Deploy: shared hosting dan VPS |
| 11 | **Proyek berkelanjutan:** perpustakaan |
| 12 | **Proyek latihan:** soal panjang dengan kunci |
| 13 | **Proyek mandiri:** brief nyata tanpa kunci |

## Proyek

- **Berkelanjutan (perpustakaan):** API perpustakaan versi Laravel dengan kontrak yang sama persis dengan
  versi Node. Frontend dari Kelas React diarahkan ke API ini tanpa diubah, dan uji integrasinya tetap
  lulus. Ditambah halaman Blade untuk petugas.
- **Mandiri:** Sistem pemesanan sederhana untuk usaha yang sama, dengan halaman admin.

## Bukti lulus

Frontend React dari Kelas React berjalan di atas API Laravel tanpa perubahan kode, uji Pest lulus, dan
aplikasinya online di hosting.

## Bahan sementara

Sampai kelas ini diisi, bahan lama ada di folder berikut. Setelah kelas ini selesai dibuat, isinya dipindah
ke bab-bab di atas dan folder lama dihapus.

- [`../../../docs/backend/laravel/teori/`](../../../docs/backend/laravel/teori/)
- [`../../../labs/backend/laravel/`](../../../labs/backend/laravel/)
