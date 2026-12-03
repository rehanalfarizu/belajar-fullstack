# Basis data relasional dan transaksi

**ID `postgresql` · Prasyarat `node-http`**

Relasi menghubungkan tabel lewat pengenal. Misalnya satu anggota dapat
memiliki beberapa peminjaman. Kunci utama membedakan setiap baris.
Kunci asing memeriksa bahwa hubungan menunjuk data yang ada.
`JOIN` membaca beberapa tabel berdasarkan hubungan tersebut.

## Baca dan telusuri

1. Baca [SQL dasar](../06-backend/nodejs/bab-07-sql-dasar/materi.md).
   Tulis hasil yang kamu harapkan untuk satu pencarian kosong dan satu yang berhasil.
2. Baca [relasi SQL](../06-backend/nodejs/bab-08-sql-relasi/materi.md).
   Buat tabel kecil berisi dua anggota dan tiga peminjaman. Prediksi berapa baris
   yang muncul ketika tabel digabungkan, lalu jalankan latihan.
3. Baca [Node dan PostgreSQL](../06-backend/nodejs/bab-09-node-dan-postgresql/materi.md).
   Telusuri satu transaksi. Saat peminjaman mengubah stok dan membuat catatan,
   kedua operasi perlu berhasil bersama. `ROLLBACK` membatalkan perubahan
   yang belum disahkan.

## Penilaian

Di basis data latihan, tunjukkan satu hubungan yang diperiksa dengan
constraint, satu kueri `JOIN`, dan satu transaksi yang dibatalkan.
Simpan hasil kueri sebelum dan sesudah pembatalan. Jika kueri
menghasilkan baris lebih banyak dari perkiraan, periksa banyaknya
pasangan yang dibuat `JOIN` untuk setiap pengenal.

[Lanjut ke API perpustakaan](../06-backend/nodejs/bab-14-proyek-perpustakaan/materi.md).
[Rujukan PostgreSQL](../../docs/databases/README.md).
