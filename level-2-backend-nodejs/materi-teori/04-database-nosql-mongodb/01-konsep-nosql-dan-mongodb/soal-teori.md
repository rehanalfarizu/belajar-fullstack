# Soal Teori: Konsep NoSQL dan MongoDB

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Padanan istilah

Pasangkan istilah PostgreSQL dengan padanannya di MongoDB: tabel, baris, kolom, `JOIN`.

## Soal 2: Terjemahkan query

Tulis padanan MongoDB untuk:

a. `SELECT * FROM produk WHERE kategori = 'kopi'`
b. `SELECT * FROM produk WHERE harga < 20000`
c. `UPDATE produk SET stok = 0 WHERE nama = 'Matcha'`

## Soal 3: Data disematkan

Toko menyimpan nama dan alamat pelanggan di dalam setiap dokumen pesanan. Pelanggan pindah
alamat. Apa masalah yang muncul, dan kapan menyalin data seperti ini justru masuk akal?

## Soal 4: Pilih database

Untuk setiap aplikasi, pilih SQL atau dokumen dan beri alasan singkat:

a. Sistem pembayaran SPP mahasiswa
b. Penyimpanan log aktivitas aplikasi yang bentuknya berbeda-beda setiap jenis kejadian
c. Aplikasi pemesanan jasa website dengan pelanggan, proyek, dan pembayaran bertahap
d. Katalog produk marketplace dengan atribut sangat beragam (baju punya ukuran, laptop punya RAM)

## Soal 5: Celah filter

Endpoint login memakai `users.findOne({ email: req.body.email })`. Penyerang mengirim
`{"email": {"$ne": null}, "password": "..."}`. Apa yang terjadi pada pencarian user, dan
bagaimana mencegahnya?

## Soal 6: Interview

Pewawancara bertanya: "Kenapa proyekmu memakai PostgreSQL, bukan MongoDB?" Tulis jawabanmu
dalam 3 sampai 4 kalimat.
