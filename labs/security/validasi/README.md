# Laboratorium keamanan — Batas masukan pelanggan

**ID `validasi` · Kesulitan 3 · Prasyarat `kondisi` · 40 menit**

Formulir perpustakaan mengirim objek berisi `name`, `email`, dan `age`.
Server harus memeriksa bentuk dan nilai sebelum menyimpan data. Batas
kepercayaan adalah titik ketika data dari sumber luar masuk ke aplikasi.
Validasi antarmuka membantu pengguna, sedangkan keputusan untuk menyimpan
data dibuat oleh server.

## Kontrak

Isi [kode awal](latihan.mjs). Kembalikan `{ ok: true, data }` untuk masukan
sah. Kembalikan `{ ok: false, errors }` dengan daftar kode galat untuk
masukan yang salah. Gunakan urutan `NAME_INVALID`, `EMAIL_INVALID`,
lalu `AGE_INVALID`. Gunakan `BODY_INVALID` untuk nilai selain objek JSON.

| Properti | Aturan |
|---|---|
| `name` | Teks 1–80 unit UTF-16 setelah spasi di awal dan di akhir dibuang |
| `email` | Teks maksimal 254 unit UTF-16, dengan satu `@`, tanpa spasi, dan titik pada bagian domain |
| `age` | Bilangan bulat antara 13 dan 120, termasuk kedua batas |

Masukan diasumsikan berasal dari penguraian JSON. Salin hanya tiga
properti yang diterima. Gunakan kode galat yang stabil tanpa
mengembalikan nilai yang ditolak ke pengguna. Pemeriksaan alamat surel
sederhana cukup untuk latihan. Verifikasi kepemilikan alamat adalah
langkah lain.

## Praktik

1. Prediksi hasil untuk nama kosong, umur `"20"`, dan objek yang lengkap.
2. Uji aturan tipe sebelum mengolah nilai. Uji nilai batas untuk setiap properti.
3. Jalankan `node --test labs/security/validasi/latihan.test.mjs`.
4. Tambahkan uji sendiri yang membuktikan properti di luar skema tidak tersalin.

Jika terjadi `TypeError` saat memanggil `trim()`, periksa tipe nilai sebelum
memanggil metode. Jika kode menerima umur berbentuk teks, cari konversi yang
terjadi sebelum pemeriksaan.

Lulus setelah setiap penolakan punya alasan dan semua uji berhasil. Jelaskan
apa yang dapat dan belum dapat dibuktikan dengan memeriksa masukan saja.
[Solusi acuan](acuan.mjs)
