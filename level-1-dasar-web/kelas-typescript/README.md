# Kelas TypeScript

> **Status: kerangka.** Kelas ini akan diisi dengan pola yang sama seperti
> [Kelas HTML](../../level-1-dasar-web/kelas-html/README.md) (setiap bab: `materi.md`, `contoh/`, `latihan/`,
> `kunci.md`) **sebelum** kamu sampai di sini. Langkah 5 di [MULAI-DI-SINI.md](../../MULAI-DI-SINI.md),
> setelah kelas JavaScript.

## Tujuan

Menangkap kesalahan sebelum program dijalankan, dan memaksa diri berpikir tentang bentuk data.

## Rencana bab

| Bab | Isi |
|---|---|
| 01 | Kenapa TypeScript, memasang dan menjalankan `tsc --strict` |
| 02 | Tipe dasar dan inferensi |
| 03 | Tipe objek, `type`, dan `interface` |
| 04 | Union dan narrowing |
| 05 | Fungsi dan generic |
| 06 | Data dari luar: `unknown`, memeriksa data saat program berjalan |
| 07 | **Proyek berkelanjutan:** perpustakaan |
| 08 | **Proyek latihan:** soal panjang dengan kunci |
| 09 | **Proyek mandiri:** brief nyata tanpa kunci |

## Proyek

- **Berkelanjutan (perpustakaan):** Ubah JavaScript proyek perpustakaan ke TypeScript tanpa `any`, dengan pemeriksaan data JSON yang masuk.
- **Mandiri:** Ubah pencatat kas dari Kelas JavaScript ke TypeScript dan catat bug yang ditemukan oleh compiler.

## Bukti lulus

Kode proyek perpustakaan lolos `npx tsc --strict --noEmit` tanpa `any`.

## Bahan sementara

Sampai kelas ini diisi, bahan lama ada di folder berikut. Setelah kelas ini selesai dibuat, isinya dipindah
ke bab-bab di atas dan folder lama dihapus.

- [`../materi-teori/04-typescript-fundamental/`](../materi-teori/04-typescript-fundamental/)
- [`../materi-praktikum/04-latihan-typescript/`](../materi-praktikum/04-latihan-typescript/)
