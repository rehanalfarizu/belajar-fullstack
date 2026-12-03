# Kepemilikan, pinjaman, dan masa hidup referensi

**ID `rust-ownership` · Prasyarat `rust-dasar` · 60 menit**

Kamu akan menentukan siapa yang memiliki data, kapan kepemilikan berpindah,
dan bagaimana fungsi meminjam data untuk membaca atau mengubahnya.

## Mekanisme

- **Ownership** atau kepemilikan menentukan nilai mana yang bertanggung jawab
  atas pelepasan sumber daya. Ketika pemilik keluar dari cakupan, nilainya
  dilepas kecuali sudah dipindahkan.
- **Move** memindahkan kepemilikan. Jika `let second = first;` memindahkan
  sebuah `String`, nama `first` tidak lagi dapat digunakan untuk nilai itu.
  Tipe yang menerapkan `Copy`, seperti `i32`, dapat disalin pada penugasan.
- **Borrowing** atau peminjaman memakai referensi. `&T` memberi akses baca
  bersama. `&mut T` memberi akses eksklusif selama pinjaman diperlukan.
  Ketika ini tumpang tindih, pemeriksa pinjaman (*borrow checker*) menolak kode.
- **Lifetime** adalah rentang penggunaan referensi yang perlu terbukti sah.
  Anotasi seperti `'a` menjelaskan hubungan masa hidup antar-referensi kepada
  kompiler. Anotasi itu tidak memperpanjang hidup sebuah nilai.

String yang dimiliki dapat menunjuk alokasi di heap, yaitu wilayah memori
yang dipakai untuk data dengan ukuran yang ditentukan saat program berjalan.
Ketika `String` dipindah, nilai pemilik berpindah tanpa menyalin semua byte
teks di heap. Referensi `&str` meminjam sebagian atau seluruh byte teks yang sah.

## Telusuri contoh

Buka [contoh kepemilikan](../../labs/rust/examples/kepemilikan.rs).
Prediksi keluaran sebelum menjalankan `cargo run --example kepemilikan`
dari `labs/rust`.

| Tempat | Yang memiliki atau meminjam |
|---|---|
| `label` dibuat | `label` memiliki string |
| `first_word(&label)` | Hasil meminjam dari `label` sampai pemakaian terakhir |
| `label.push_str(...)` | Perubahan boleh dilakukan setelah pinjaman baca selesai |
| `choose_longer(&label, &fallback)` | Hasil terkait dengan kedua masukan melalui `'a` |

## Praktik dan penilaian

1. Pada salinan, pindahkan `println!` yang membaca `word` ke sesudah
   `push_str`. Jalankan pemeriksaan kompilasi dan telusuri pesan pinjaman.
2. Buat fungsi yang menerima `&str` dan mengembalikan potongan yang
   dipinjam. Tunjukkan pemanggil tetap bisa membaca string asal.
3. Jelaskan mengapa referensi ke variabel yang dibuat di dalam fungsi
   tidak bisa dikembalikan. Jika pemanggil butuh data itu, pertimbangkan
   mengembalikan nilai yang dimiliki.
4. Buat tabel untuk dua rancangan fungsi. Gunakan `String` ketika fungsi
   perlu memiliki datanya, dan `&str` saat cukup membacanya.

Periksa lokasi pemilik, titik pemindahan, dan pemakaian terakhir sebelum
menambahkan `clone()`. Lulus ketika bisa menjelaskan empat konsep dan
memperbaiki satu galat peminjaman dengan menyusun ulang pemakaian referensi.

Lanjut ke [Result dan berkas](03-galat-dan-berkas.md).
Rujukan resmi ada di [daftar rujukan](../../docs/references/README.md#rust).
