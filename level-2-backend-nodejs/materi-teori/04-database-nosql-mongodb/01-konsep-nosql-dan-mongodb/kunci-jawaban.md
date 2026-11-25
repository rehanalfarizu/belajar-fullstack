# Kunci Jawaban: Konsep NoSQL dan MongoDB

---

## Soal 1

- Tabel → **collection**
- Baris → **dokumen**
- Kolom → **field** (properti di dokumen)
- `JOIN` → biasanya **data disematkan** di dalam dokumen; kalau perlu digabung, ada `$lookup`
  di *aggregation pipeline*, atau `populate` di Mongoose.

## Soal 2

```javascript
produk.find({ kategori: "kopi" });                          // a
produk.find({ harga: { $lt: 20000 } });                     // b
produk.updateOne({ nama: "Matcha" }, { $set: { stok: 0 } }); // c
```

Untuk c, `updateMany` dipakai kalau mungkin ada lebih dari satu produk bernama Matcha.

## Soal 3

Alamat baru tidak otomatis masuk ke dokumen pesanan lama. Kalau alamat di pesanan dipakai
untuk pengiriman berikutnya, barang bisa terkirim ke alamat lama. Kode aplikasi harus
memperbarui semua salinan, atau data yang sering berubah sebaiknya tidak disalin.

Menyalin justru masuk akal kalau yang dibutuhkan adalah **foto pada saat itu**. Contohnya alamat
pengiriman dan harga barang di pesanan yang sudah dibayar: memang harus tetap seperti saat
transaksi terjadi, walau profil atau harga produk berubah kemudian.

## Soal 4

a. **SQL**: uang, butuh transaksi dan konsistensi ketat, data relasional (mahasiswa, tagihan,
   pembayaran).
b. **Dokumen**: bentuk tiap kejadian berbeda, ditulis sekali, jarang digabung.
c. **SQL**: entitas saling berhubungan dan ada pembayaran.
d. **Dokumen** cocok untuk atribut yang beragam. (PostgreSQL juga bisa dengan kolom `JSONB`,
   jadi SQL tetap pilihan yang masuk akal kalau bagian lain aplikasinya relasional.)

## Soal 5

Filter menjadi "user yang email-nya tidak sama dengan null", yang cocok dengan user **pertama**
di collection. Kalau kode setelahnya juga lemah (misalnya ada celah di pengecekan password),
penyerang bisa masuk sebagai user itu tanpa tahu email-nya.

Pencegahan: validasi tipe input sebelum dipakai (`typeof email === "string"`), atau ubah
paksa menjadi teks (`String(req.body.email)`), dan pakai library validasi atau schema.

## Soal 6

Contoh:

> Data proyek saya relasional: pelanggan punya banyak pesanan, setiap pesanan punya beberapa
> pembayaran. PostgreSQL menjaga hubungan itu lewat foreign key dan constraint, sehingga data
> yang tidak konsisten ditolak oleh database sendiri. Saya juga butuh transaksi untuk
> pembayaran dan laporan dengan `JOIN` dan `GROUP BY`, yang menjadi kekuatan SQL. MongoDB akan
> lebih cocok kalau datanya berupa dokumen dengan bentuk beragam yang jarang digabung.
