# Kelas Fullstack dan Deploy

> **Status: kerangka.** Kelas ini akan diisi dengan pola yang sama seperti
> [Kelas HTML](../../05-frontend/html/README.md) (setiap bab: `materi.md`, `contoh/`, `latihan/`,
> `kunci.md`) **sebelum** kamu sampai di sini. Langkah 9 di [START-HERE.md](../../../START-HERE.md),
> setelah [Kelas Laravel](../laravel/README.md).

## Tujuan

Menyatukan frontend dan backend menjadi satu aplikasi yang aman dan online.

## Rencana bab

| Bab | Isi |
|---|---|
| 00 | Persiapan: memindahkan API Node dan frontend React perpustakaan ke TypeScript, ditambah ESLint untuk TS |
| 01 | Desain REST API: satu kontrak tertulis (OpenAPI) yang dipatuhi API Node dan API Laravel |
| 02 | CORS dan cookie |
| 03 | Autentikasi fullstack dengan cookie `HttpOnly` |
| 04 | Validasi di dua sisi dan upload file |
| 05 | Mengambil data dengan TanStack Query: cache, invalidasi, pengganti `useEffect` + `fetch` manual |
| 06 | Next.js App Router: rute, Server Component, SSR dan SSG |
| 07 | Next.js lanjutan: Server Action, autentikasi, deploy ke Vercel |
| 08 | Deployment: environment, migrasi database, rollback |
| 09 | Keamanan aplikasi web |
| 10 | Optimasi untuk produksi |
| 11 | **Proyek berkelanjutan:** perpustakaan |
| 12 | **Proyek latihan:** soal panjang dengan kunci |
| 13 | **Proyek mandiri:** brief nyata tanpa kunci |

Mulai kelas ini, semua kode memakai TypeScript. Kelas Node dan Kelas React sengaja memakai JavaScript
supaya kamu fokus pada konsep backend dan React lebih dulu. Bab 00 adalah jembatannya: proyek yang sudah
jalan dan sudah teruji dipindah ke TypeScript, dan uji yang ada menjadi jaring pengaman. Ilmunya dari
[Kelas TypeScript](../../04-typescript/README.md).

## Proyek

- **Berkelanjutan (perpustakaan):** Aplikasi perpustakaan lengkap online: frontend Next.js dan API terpisah
  (Node atau Laravel, keduanya mematuhi kontrak yang sama), login dengan cookie, migrasi database otomatis
  saat deploy.
- **Mandiri:** Aplikasi untuk usaha yang sama, online dan dipakai pemiliknya minimal satu minggu. Catat masalah yang muncul saat dipakai sungguhan.

## Bukti lulus

Aplikasi yang bisa dibuka orang lain, dan kamu bisa menjelaskan isi setiap file di repo-nya tanpa catatan.

## Bahan sementara

Sampai kelas ini diisi, bahan lama ada di folder berikut. Setelah kelas ini selesai dibuat, isinya dipindah
ke bab-bab di atas dan folder lama dihapus.

- [`../../../docs/backend/integrasi/teori/`](../../../docs/backend/integrasi/teori/)
- [`../../../labs/backend/integrasi/`](../../../labs/backend/integrasi/)
- [`../../../docs/backend/integrasi/tutorial/`](../../../docs/backend/integrasi/tutorial/)
- [`../../../labs/security/web/`](../../../labs/security/web/)
