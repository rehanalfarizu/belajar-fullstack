# Konkurensi dan pengiriman pesan

**ID `rust-thread` · Prasyarat `rust-cli` · 45 menit**

Thread adalah alur eksekusi di dalam proses. Konkurensi membuat pekerjaan
berlangsung dalam bagian-bagian yang bisa saling berselang. Paralelisme
berarti bagian-bagian itu benar-benar berjalan pada saat yang sama.
Contoh ini memakai dua thread untuk menghitung stok dari dua bagian data.

## Alur eksekusi

Baca [contoh konkurensi](../../labs/rust/examples/konkurensi.rs)
dan jalankan dari `labs/rust`.

```bash
cargo run --example konkurensi
```

1. Thread utama membuka saluran dengan `mpsc::channel()`. Saluran memisahkan
   pihak yang mengirim pesan dari pihak yang menerima pesan.
2. Setiap pekerjaan memindahkan data dan pengirimnya ke thread dengan `move`.
   Thread menghitung hasil lokal lalu mengirim pasangan nomor bagian dan total.
3. Thread utama menutup pengirim awal agar penerima selesai ketika semua
   pengirim pekerja sudah dilepas.
4. Penerima mengumpulkan pesan. Urutan kedatangan bergantung pada penjadwalan
   dan lama kerja. Hasil diurutkan berdasarkan nomor bagian sebelum dicetak.

Prediksi total setiap bagian dan total gabungan sebelum menjalankan.
Hasil cetak berurutan `Bagian 1: 5`, `Bagian 2: 7`, lalu `Total: 12`.

## Praktik dan penilaian

1. Tambahkan satu bagian kosong dan satu bagian baru. Tulis prediksi lengkap.
2. Ganti total lokal dengan `Result` jika data bagian harus diperiksa.
   Tentukan bagaimana galat dari salah satu bagian sampai ke thread utama.
3. Jelaskan apa yang terjadi bila pengirim awal tetap aktif saat penerima
   menunggu akhir aliran pesan. Buktikan dari alur kepemilikan, lalu
   periksa `drop(sender)` bila program menunggu terlalu lama.
4. Bandingkan dengan versi satu thread untuk data kecil. Catat biaya
   pembentukan thread dan pengiriman hasil sebelum memilih rancangan.

Lulus ketika bisa membedakan urutan kedatangan dan urutan keluaran serta
menunjukkan bagaimana kegagalan pekerja dilaporkan. Lanjutkan pendalaman
dari [jalur Rust di daftar pengembangan](../../academy/ANTRIAN.md).
