# Laboratorium

Mulai dari [sembilan paket siklus praktik fondasi](fundamentals/siklus/README.md).
Masing-masing menyediakan contoh yang dapat dijalankan, kode awal,
galat yang perlu diperbaiki, dan uji kontrak.

| ID | Kegiatan | Kesulitan |
|---|---|---|
| `algoritma` | [Ringkasan stok dengan JavaScript](fundamentals/stock-summary/README.md) | 3 · Mandiri |
| `debug` | [Lacak galat rata-rata stok](programming/debugging/README.md) | 2 · Dengan petunjuk |
| `validasi` | [Validasi masukan pelanggan](security/validasi/README.md) | 3 · Mandiri |
| `keamanan-arsitektur` | [Modul keamanan dan arsitektur software, 13 bab](security/keamanan-arsitektur/README.md) | 2–4 · Bertahap |
| `rust-cli` | [Ringkasan stok dari berkas dengan Rust](rust/README.md) | 4 · Tantangan rekayasa |
| `ai-evaluasi` | [Evaluasi keluaran AI tiruan](ai-engineering/evaluasi/README.md) | 3 · Mandiri |

Periksa prasyarat di [kurikulum](../CURRICULUM.md). Setiap laboratorium
menyediakan kontrak yang dapat diuji. Jalankan uji latihan pada kode awal
untuk melihat kasus yang perlu kamu selesaikan. Solusi acuan diperiksa
melalui `npm run uji:akademi` untuk laboratorium Node. Laboratorium Rust
memakai `cargo test` dan punya langkah terpisah.

## Latihan menurut bidang

- **Alat dan fondasi.** [Git](fundamentals/git/README.md), [praktik rekayasa](fundamentals/rekayasa/README.md),
  dan [logika bertahap](programming/logika/README.md).
- **Pemrograman.** [Proyek latihan JavaScript](programming/javascript/materi.md) dan
  [praktikum TypeScript](programming/typescript/README.md).
- **Web.** [Vue](frontend/vue/README.md), [React lanjutan](frontend/react-lanjutan/README.md),
  [pengujian antarmuka](frontend/pengujian/README.md), dan [integrasi API](backend/integrasi/01-latihan-fullstack/README.md).
- **Data dan sistem.** [Basis data](database/README.md) dan [desain sistem](systems/desain-sistem/README.md).
- **Operasi.** [Docker, CI/CD, dan penerapan](infrastructure/README.md).
