# Laboratorium AI — Pemeriksaan keluaran sebelum ditinjau

**ID `ai-evaluasi` · Kesulitan 3 · Prasyarat `arsitektur` dan `validasi`**

Sebuah fitur menghasilkan ringkasan layanan perpustakaan. Model memberi
teks dan ID rujukan. Aplikasi memeriksa bentuk respons terlebih dahulu.
Petugas kemudian membaca sumber dan memeriksa apakah teks sesuai.
Latihan ini memakai respons tiruan dan tidak memerlukan akun atau kunci API.

## Kontrak evaluasi

Isi [kode awal](latihan.mjs) untuk `evaluateSummary(reply, sourceIds)`.
Set `sourceIds` berisi ID dokumen yang sudah dipilih aplikasi dari
katalog internal. Respons yang lulus berbentuk objek dengan `summary`
berisi 1–1.200 unit UTF-16 setelah `trim()`, dan `sources` berupa
array dengan sedikitnya satu ID yang semuanya ada dalam set tersebut.

- Bentuk salah atau teks di luar batas menghasilkan
  `{ readyForReview: false, reason: "INVALID_SUMMARY" }`.
- Sumber kosong atau di luar daftar menghasilkan
  `{ readyForReview: false, reason: "UNVERIFIED_SOURCE" }`.
- Respons yang melewati dua pemeriksaan menghasilkan
  `{ readyForReview: true }`. Petugas masih harus membandingkannya dengan sumber.

Langkah ini hanya memutuskan kesiapan peninjauan. Rangkuman tidak
memberi izin untuk menjalankan tindakan pada data perpustakaan.

## Praktik

1. Perkirakan hasil untuk teks kosong, sumber yang hilang, teks normal,
   dan respons yang menyebut sumber yang sah tetapi merangkum fakta keliru.
2. Jalankan `node --test labs/ai-engineering/evaluasi/latihan.test.mjs`.
3. Tulis empat respons tiruan baru. Catat mana yang benar secara fakta,
   mana yang lolos pemeriksaan bentuk, dan mana yang memerlukan koreksi manusia.
4. Jelaskan perbedaan antara kecocokan ID rujukan dan ketepatan klaim.
   Untuk tahap berikutnya, buat daftar kriteria faktual bagi petugas peninjau.

Jika semua respons ditolak, periksa bentuk `sourceIds` dan pastikan
set itu berisi ID dokumen, bukan judul. Jika respons kosong lolos,
periksa kapan spasi dibuang.

Kumpulkan hasil tes dan matriks empat respons tersebut.
[Solusi acuan](acuan.mjs)
