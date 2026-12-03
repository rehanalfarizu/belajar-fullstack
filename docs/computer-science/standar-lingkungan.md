# Standar Lingkungan Pengembangan

Pasang alat untuk menjalankan bahasa pemrograman langsung di laptop.
Jalankan layanan pendukung seperti basis data dengan Docker. Dengan susunan ini,
versi layanan dan pengaturannya dapat dicatat bersama kode.

## Kenapa tidak XAMPP/Laragon

| | XAMPP/Laragon | Standar repo ini |
|---|---|---|
| Isi | PHP, Apache, MySQL dalam satu paket | Setiap bagian terpisah dan jelas fungsinya |
| Versi basis data | Tergantung paket yang terpasang | Ditulis di `compose.yaml`, sama di semua laptop |
| Basis data | MySQL/MariaDB | PostgreSQL, sama untuk Node dan Laravel |
| Server web | Apache | Server bawaan framework (`node`, `php artisan serve`, Vite) |
| Di tim | Jarang, karena "jalan di laptopku" | Satu file compose di repo, semua orang `docker compose up` |
| Saat online | Berbeda jauh dengan server sungguhan | Mirip: server sungguhan juga memakai container |

## Alat yang dipasang

| Alat | Untuk | Cara pasang (macOS) |
|---|---|---|
| Git | semua kelas | `xcode-select --install` atau `brew install git` |
| VS Code | semua kelas | code.visualstudio.com, ekstensi: ESLint, Prettier, PostgreSQL |
| Node.js LTS (22 atau lebih baru) | JavaScript, Node, React, Vue | nodejs.org, atau `brew install fnm` lalu `fnm install --lts` |
| Docker Desktop | database untuk Node dan Laravel | docker.com/products/docker-desktop |
| PHP 8.5 + Composer | Laravel | Mac chip M (Apple Silicon), macOS 14.6+: Laravel Herd (herd.laravel.com). Mac Intel: `brew install php composer` (Herd tidak mendukung Intel). |
| Chrome + React Developer Tools | frontend | Chrome Web Store |

Tidak perlu memasang PostgreSQL, MySQL, Apache, XAMPP, atau Laragon.

## Alat untuk jalur Rust

Pasang Rust dan Cargo saat memasuki [pelajaran awal Rust](../../lessons/09-rust/01-tipe-dan-cargo.md).
Laboratorium ini memakai edisi 2024 dengan Rust minimal 1.85. Verifikasi
alat dengan `rustc --version` dan `cargo --version`. Jalankan `cargo test`
dari `labs/rust` untuk memeriksa contoh acuan.

## Layanan dengan Docker

Berkas [`compose.yaml`](../../compose.yaml) di folder utama repositori mendefinisikan layanan berikut.

| Layanan | Alamat | Login |
|---|---|---|
| PostgreSQL 17 | `localhost:5432` | user `belajar`, password `belajar` |
| pgAdmin 4 | `http://localhost:5050` | langsung masuk; password server: `belajar` |

Docker menyiapkan basis data `perpus` untuk Kelas Node dan `perpus_laravel` untuk Kelas Laravel.

```bash
docker compose up -d       # nyalakan (dari root repo)
docker compose ps          # cek status, db harus "healthy"
docker compose stop        # matikan setelah belajar, data tetap ada
docker compose logs db     # lihat log kalau ada masalah
docker compose down -v     # hapus semuanya, termasuk data
```

Buka konsol basis data dengan `docker compose exec db psql -U belajar -d perpus`.

Kredensial di atas **hanya untuk laptop sendiri**, dan port hanya dibuka untuk `127.0.0.1`. Di server
sungguhan, password diambil dari variabel lingkungan atau layanan rahasia, tidak pernah ditulis di repo
(Kelas Fullstack).

## Koneksi dari aplikasi

| Kelas | Pengaturan |
|---|---|
| Node | `.env`: `DATABASE_URL=postgres://belajar:belajar@localhost:5432/perpus` |
| Laravel | Cek dulu `php -v` minimal 8.5.13 (rilis keamanan November 2026). `.env`: `DB_CONNECTION=pgsql`, `DB_HOST=127.0.0.1`, `DB_PORT=5432`, `DB_DATABASE=perpus_laravel`, `DB_USERNAME=belajar`, `DB_PASSWORD=belajar` |
| pgAdmin | Host `db` (nama layanan di dalam Docker), bukan `localhost` |

## Masalah yang sering terjadi

| Gejala | Penyebab dan solusi |
|---|---|
| `port is already allocated` / port 5432 dipakai | PostgreSQL lain menyala (Homebrew atau Postgres.app). Matikan: `brew services stop postgresql@17`. |
| `Cannot connect to the Docker daemon` | Docker Desktop belum dibuka. |
| `ECONNREFUSED 127.0.0.1:5432` dari Node | Database belum menyala, atau belum "healthy". Cek `docker compose ps`. |
| Perubahan di `tools/infra/postgres/init/` tidak berlaku | Skrip init hanya jalan saat volume masih kosong. Jalankan `docker compose down -v` lalu `up -d` (data latihan dibuat ulang dengan `npm run seed`). |
| Laptop terasa berat | Docker Desktop memakai RAM. `docker compose stop` saat tidak dipakai, atau kecilkan batas memori di pengaturan Docker Desktop. |
| `Anda tidak dapat membuka aplikasi "Herd"` | Herd hanya untuk Mac chip M. Di Mac Intel pakai PHP dari Homebrew. |
| `Errno::EEXIST ... homebrew/locks` saat `brew upgrade` | Sisa proses brew yang macet atau bug Homebrew di Mac Intel. Kosongkan `/usr/local/var/homebrew/locks/*`, lalu ulangi dengan `HOMEBREW_DOWNLOAD_CONCURRENCY=1 brew upgrade php`. |
