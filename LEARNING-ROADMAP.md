# Peta belajar

Ingin langsung mengikuti langkah bernomor? Buka [00-MULAI-DI-SINI](00-MULAI-DI-SINI/README.md).
Halaman ini menjelaskan alasan urutannya dan jalur tambahan.

Mulai dari [status sesi](START-HERE.md#langkah-sekarang). Jika baru belajar
memprogram, kerjakan fondasi di bawah. Jika sedang mengerjakan suatu bab, selesaikan
satu latihan dari bab itu dan gunakan hasilnya untuk menentukan konsep yang perlu diulang.

## Urutan utama

| Tahap | Kegiatan | Bukti sebelum maju |
|---|---|---|
| 0. Lingkungan | `komputer` → `git` | Jalankan program dari terminal, jelaskan hubungan berkas dan proses, lalu tunjukkan perubahan di Git |
| 1. Logika | `berpikir` → `javascript-pertama` → `variabel` → `kondisi` → `perulangan` → `fungsi` | Tulis algoritma dan prediksi nilai variabel sebelum menjalankan kode |
| 2. Pemrograman mandiri | `koleksi` → `algoritma`, kemudian `baca-kode` → `debug` dan `fondasi` | Selesaikan soal baru, jelaskan hasilnya, dan perbaiki satu galat dengan uji |
| 3. Web dan antarmuka | `html` → `css`, lalu `dom` → `asinkron` dan `typescript` → `react` | Buat formulir yang bisa dipakai dengan papan ketik dan uji keadaan berhasil serta gagal |
| 4. Server dan data | `node-http` → `express`, `postgresql`, dan `validasi` → `api-perpustakaan` | Terangkan perjalanan permintaan dari HTTP hingga transaksi basis data |
| 5. Integrasi | `react` + `node-http` → `next` | Jelaskan batas server dan klien, lalu integrasikan fitur dengan API |
| 6. Rekayasa lanjutan | `arsitektur` + `pengujian` → `desain-sistem` | Ukur kapasitas dan dokumentasikan alasan memilih desain |
| 7. Operasi dan proyek akhir | `docker` → `ci` → `operasi`, dengan `audit-aman` dan `portofolio` | Peragakan rilis, pemulihan data uji, tinjauan keamanan, dan demo proyek |

Prasyarat rinci dan tautan setiap tahap ada di [kurikulum](CURRICULUM.md).
React dan Express boleh dipelajari begitu prasyarat masing-masing terbukti.
Kamu bisa mempelajari HTML sejak awal, sambil berlatih logika dengan JavaScript.

## Jalur paralel

- **Rust.** Setelah lulus `fondasi`, kerjakan `rust-dasar` → `rust-ownership` →
  `rust-result` → `rust-cli` → `rust-thread`. Jalur ini bisa berjalan bersamaan dengan pengembangan web.
- **Keamanan.** Mulai `validasi` setelah memahami kondisi. Gunakan pemeriksaan
  masukan itu di API, kemudian ikuti `audit-aman` setelah memahami pengujian.
- **Mutu.** Kerjakan `pengujian` setelah `debug`. Setelah proyek React, lanjutkan
  ke `uji-frontend` untuk menguji perilaku yang dilihat pengguna.
- **AI.** Kerjakan `ai-evaluasi` setelah mendesain batas modul dan mempraktikkan
  validasi. Gunakan respons tiruan sampai aturan keputusan dan uji dapat dijelaskan.
- **Karier.** Setelah `fondasi`, tulis bukti kerja untuk `portofolio`. Pakai
  bukti itu saat menyiapkan demo proyek akhir.
- **Alternatif.** Gunakan `vue` untuk membandingkan pola reaktivitas. Gunakan
  `laravel` setelah API dan antarmuka utama siap. Bangun ulang API perpustakaan
  dengan kontrak yang sama dan periksa bahwa frontend React masih berfungsi.

## Pilihan teknologi

Jalur web utama memakai HTML, CSS, JavaScript, TypeScript, React, Node.js,
Express, PostgreSQL, dan Next.js. Gunakan Git untuk riwayat, Vitest dan
Playwright pada pengujian yang sesuai, Docker untuk layanan lokal, dan GitHub
Actions untuk integrasi berkelanjutan. Kuasai SQL sebelum memilih ORM, yaitu
pustaka yang memetakan data relasional ke struktur program. Prisma jadi rute
ORM utama yang direncanakan. NestJS mengikuti TypeScript, kontrak API, dan
injeksi dependensi. Tailwind CSS mengikuti dasar CSS dan tata letak responsif.

Jalur sistem dimulai dengan pustaka standar Rust dan Cargo, alat untuk
membangun serta menguji paket Rust. Tokio, Axum, SQLx, Serde, Tracing,
Criterion, dan WebAssembly masuk setelah kontrak, pengujian, konkurensi,
dan penanganan galat dikuasai. Status dan bukti untuk materi yang masih
direncanakan tersedia di [daftar pengembangan](academy/ANTRIAN.md).
