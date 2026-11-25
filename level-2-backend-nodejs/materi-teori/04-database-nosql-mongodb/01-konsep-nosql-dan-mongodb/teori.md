# Konsep NoSQL dan MongoDB: Database Berbentuk Dokumen

> Waktu baca: 20 menit. **Ditunda di rencana 20 minggu**: baca untuk wawasan atau kalau
> lowongan yang kamu tuju memintanya. Prasyarat: [SQL dasar](../../03-database-sql-postgresql/01-sql-dasar/teori.md).

## Kenapa ini penting

Sebagian lowongan menyebut MongoDB, dan pertanyaan "kapan pakai SQL, kapan NoSQL?" cukup sering
muncul di interview. Kamu tidak perlu mahir MongoDB untuk magang web pertama, tapi perlu bisa
menjelaskan perbedaannya dan alasan memilih salah satu.

## Bedanya dengan database relasional

| | PostgreSQL (relasional) | MongoDB (dokumen) |
|---|---|---|
| Wadah data | Tabel → baris | Collection → dokumen |
| Bentuk data | Kolom tetap, sama untuk semua baris | Dokumen mirip JSON, bentuknya boleh berbeda |
| Hubungan | Foreign key + `JOIN` | Biasanya data disematkan di dalam dokumen |
| Aturan data | Ketat (constraint di database) | Longgar, aturan biasanya di kode aplikasi |
| Bahasa query | SQL | Method JavaScript: `find`, `insertOne`, ... |
| Transaksi banyak data | Kuat, bawaan sejak dulu | Ada, tapi desainnya mendorong satu dokumen per operasi |

### Contoh bentuk data

Di PostgreSQL, pesanan dan barangnya disimpan di dua tabel lalu digabung dengan `JOIN`. Di
MongoDB, satu pesanan bisa disimpan sebagai satu dokumen utuh:

```json
{
  "_id": "6745a1...",
  "pelanggan": { "nama": "Andi", "email": "andi@contoh.id" },
  "items": [
    { "produk": "Kopi Susu", "harga": 18000, "jumlah": 2 },
    { "produk": "Roti", "harga": 12000, "jumlah": 1 }
  ],
  "total": 48000,
  "status": "lunas"
}
```

Membaca satu pesanan menjadi sangat cepat: satu dokumen, tanpa `JOIN`. Konsekuensinya: kalau
email Andi berubah, salinan email di setiap dokumen pesanan lama tidak ikut berubah, kecuali
kamu mengubahnya sendiri.

## Operasi dasar (gambaran)

Dengan driver resmi `mongodb` atau library **Mongoose**, operasinya terasa seperti method array:

| Kebutuhan | SQL | MongoDB |
|---|---|---|
| Ambil yang lunas | `SELECT * FROM pesanan WHERE status = 'lunas'` | `pesanan.find({ status: "lunas" })` |
| Total di atas 40.000 | `WHERE total > 40000` | `find({ total: { $gt: 40000 } })` |
| Tambah | `INSERT INTO ...` | `insertOne({ ... })` |
| Ubah | `UPDATE ... SET status = 'dikirim' WHERE ...` | `updateOne({ _id }, { $set: { status: "dikirim" } })` |
| Hapus | `DELETE FROM ... WHERE ...` | `deleteOne({ _id })` |

Mongoose menambahkan **schema** di sisi aplikasi (tipe, wajib diisi, nilai bawaan), karena
MongoDB sendiri tidak memaksakannya secara bawaan.

MongoDB juga punya celah sejenis SQL injection: kalau body permintaan `{"email": {"$ne": null}}`
langsung dipakai sebagai filter, syaratnya menjadi "email tidak kosong", yang cocok dengan semua
user. Validasi tipe input tetap wajib.

## Kapan memilih yang mana?

| Kebutuhan | Pilihan yang biasanya cocok |
|---|---|
| Data saling berhubungan erat: user, pesanan, pembayaran, stok | **SQL** |
| Butuh konsistensi ketat dan transaksi (uang, stok) | **SQL** |
| Laporan dan analisis dengan banyak `JOIN`/`GROUP BY` | **SQL** |
| Data yang bentuknya sangat bervariasi: log, isi formulir dinamis, katalog dengan atribut berbeda-beda | **Dokumen** |
| Data dibaca utuh sebagai satu kesatuan dan jarang digabung | **Dokumen** |

Untuk proyek portofolio di rencana ini (pemesanan, pengguna, status), datanya relasional, jadi
PostgreSQL adalah pilihan yang tepat. Itu juga jawaban yang baik di interview: pilihan database
mengikuti bentuk data dan kebutuhan konsistensi, bukan tren.

## Kesalahan umum

- **Memilih MongoDB karena "tidak perlu desain tabel".** Desain tetap perlu; hanya pindah ke kode.
- **Menyalin data yang sering berubah** ke banyak dokumen, lalu lupa memperbarui semuanya.
- **Memakai body permintaan langsung sebagai filter query.**

## Ringkasan

- Relasional: tabel, kolom tetap, foreign key, `JOIN`, constraint ketat.
- Dokumen: collection, dokumen mirip JSON, data disematkan, aturan di aplikasi.
- Pilih berdasarkan bentuk data dan kebutuhan konsistensi.

## Lanjut

- Praktikum (opsional, ditunda di rencana): [MongoDB dan Mongoose](../../../materi-praktikum/03-latihan-database/soal/03-mongodb-dan-mongoose.md).
- Topik berikutnya di rencana: [Hash password dan JWT](../../05-authentication-jwt/01-hash-password-dan-jwt/teori.md).
