# Uji mandiri fondasi

**ID `fondasi` · Prasyarat `algoritma` dan `debug` · 45–60 menit**

Jalankan `npm run belajar -- praktik fondasi` dan buka
[paket penilaian](../labs/fundamentals/siklus/fondasi/README.md).
Petugas ingin mendaftar judul
yang perlu dipesan ulang. Tulis fungsi yang menerima array buku dengan
`title` dan `stock`, serta angka ambang. Kembalikan array judul dengan
stok **lebih kecil** dari ambang. Pertahankan urutan asli. Masukan sah
berupa stok dan ambang berupa bilangan bulat nonnegatif.

## Bagian A. Membaca dan memprediksi

Untuk stok `[0, 2, 1, 5]` dan ambang 2, tulis indeks dan alasan judul
dipilih pada setiap putaran. Prediksi perubahan hasil ketika ambang
diturunkan menjadi 1. Jelaskan perbedaan `return` dan `console.log`.

## Bagian B. Implementasi

Isi fungsi di `progress/workspace/praktik/fondasi/mandiri.mjs`. Jalankan
`npm run belajar -- uji fondasi mandiri` dan tambah satu uji sendiri.
Jalankan contoh untuk array kosong,
stok nol, stok persis ambang, dan urutan masukan yang berubah. Gunakan
`assert.deepEqual` atau uji dengan `node --test`. Simpan perintah serta
keluaran yang membuktikan hasil.

## Bagian C. Penelusuran galat

Di salinan kode, ganti batas ketat dengan batas yang menerima nilai
persis ambang. Tunjukkan uji mana yang gagal, telusuri nilai kondisi,
lalu kembalikan aturan yang benar. Jelaskan satu gejala lain yang akan
muncul jika fungsi mengubah urutan masukan.

| Aspek | Poin | Ukuran |
|---|---:|---|
| Kontrak dan prediksi | 25 | Keluaran dan alasan tepat untuk kedua ambang |
| Implementasi | 35 | Mempertahankan urutan, menangani array kosong, dan mengikuti batas ketat |
| Uji | 25 | Empat kasus dapat diulang dan membedakan nilai batas |
| Diagnosis | 15 | Menjelaskan penyebab dengan uji gagal dan lulus |

Tingkat 4 memerlukan nilai minimal 80 dari 100, implementasi mandiri,
serta uji untuk kondisi kosong dan nilai batas. Catat pekerjaanmu
dengan ID `fondasi`. Lulus berarti jalur Rust dapat dimulai.
