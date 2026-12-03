# Tipe, ekspresi, dan Cargo

**ID `rust-dasar` · Prasyarat `fondasi` · 40 menit**

Rust membedakan tipe data saat kompilasi, yaitu saat kode diperiksa dan
diterjemahkan menjadi program. Mulai dari tipe nilai, ekspresi, dan cara
menjalankan proyek. Kamu akan menelusuri fungsi sederhana dan mengubahnya
tanpa mengabaikan pesan kompiler.

## Siapkan alat

Ikuti [panduan resmi instalasi Rust](https://rust-lang.org/tools/install/).
`rustup` mengelola versi Rust. `rustc` mengompilasi program dan Cargo
membangun paket serta menjalankan pengujiannya. Proyek latihan memakai
edisi 2024 dan Rust 1.85 atau lebih baru.

```bash
rustc --version
cargo --version
cd labs/rust
cargo run --example dasar
```

## Telusuri kode

Baca [contoh dasar](../../labs/rust/examples/dasar.rs). Sebelum
menjalankannya, isi tabel berisi nilai `base`, `adjustment`, dan hasil
pemanggilan `available`. Fungsi mengembalikan `i32`, bilangan bulat bertanda
32 bit. Baris terakhir di dalam fungsi adalah ekspresi yang menghasilkan
nilai. Jika ditambah titik koma, blok tidak lagi mengembalikan nilai itu.

| Keadaan | Jejak contoh |
|---|---|
| Masuk ke fungsi | `base` berisi 5, `adjustment` berisi -2 |
| Hitung ekspresi | `base + adjustment` menghasilkan 3 |
| Kembali ke pemanggil | Program menulis `Stok tersedia: 3` |

## Praktik dan penilaian

1. Tambahkan sementara titik koma pada ekspresi terakhir di `examples/dasar.rs`.
   Jalankan `cargo check --example dasar`. Jelaskan tipe nilai yang diharapkan
   dan tipe yang ditemukan. Hapus kembali titik koma setelah diperiksa.
2. Ubah nilai penyesuaian menjadi -5 atau 0. Tulis prediksi dan hasil terminal.
3. Tulis contoh mandiri untuk menghitung jumlah buku yang sudah dipinjam
   dengan fungsi bertipe. Jelaskan alasan memilih tipe bertanda atau tak bertanda.
4. Untuk tantangan, periksa apa yang seharusnya dilakukan jika angka dari
   masukan membuat stok negatif. Jelaskan aturan bisnis sebelum mengubah tipe.

Jika `cargo` tidak ditemukan, periksa hasil pemasangan dan buka ulang terminal.
Jika `Cargo.toml` tidak ditemukan, periksa `pwd`. Catat satu pesan kompiler
dan bagaimana kamu menjelaskan penyebabnya.

Lanjut ke [kepemilikan dan pinjaman](02-kepemilikan-pinjaman-dan-lifetime.md).
