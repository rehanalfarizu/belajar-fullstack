# Soal Teori: SQL Dasar

Pakai tabel dan data awal `pelanggan` dan `pesanan` dari [teori](teori.md) (data **sebelum**
contoh `UPDATE` dan `DELETE`). Tulis query di kertas, tebak hasilnya, lalu cocokkan dengan
[kunci jawaban](kunci-jawaban.md). Setelah itu jalankan di `psql`.

---

## Soal 1: Constraint

Tentukan constraint yang tepat (`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `REFERENCES`, `CHECK`,
`DEFAULT`) untuk aturan berikut:

a. Setiap pesanan harus milik pelanggan yang benar-benar ada.
b. Nomor HP tidak boleh dipakai dua akun.
c. Stok produk tidak boleh negatif.
d. Status pesanan baru otomatis `'menunggu'`.
e. Nama produk wajib diisi.

## Soal 2: Tulis query

a. Nama dan email semua pelanggan dari Solo.
b. Semua pesanan dengan total di atas 40.000, urut dari terbesar.
c. Jumlah pesanan yang statusnya bukan `'batal'`.
d. Pelanggan yang kotanya belum diisi.

## Soal 3: Tebak hasil

```sql
SELECT pelanggan_id, COUNT(*) AS jumlah
FROM pesanan
GROUP BY pelanggan_id
ORDER BY jumlah DESC, pelanggan_id;
```

## Soal 4: `WHERE` atau `HAVING`

Tulis query untuk menampilkan **kota** yang punya **lebih dari satu** pelanggan, beserta
jumlahnya. Jelaskan kenapa memakai `HAVING`.

## Soal 5: JOIN

a. Tulis query yang menampilkan nama pelanggan dan total setiap pesanan `'lunas'`.
b. Tulis query yang menampilkan nama pelanggan yang **belum pernah** memesan.

## Soal 6: Total belanja per pelanggan

Tulis query yang menampilkan nama setiap pelanggan dan jumlah total belanja dari pesanan yang
tidak batal, termasuk pelanggan yang belum pernah memesan (tampilkan 0). Urutkan dari belanja
terbesar.

Petunjuk: `COALESCE(nilai, 0)` mengganti `NULL` dengan 0.

## Soal 7: Temukan kesalahannya

```sql
SELECT nama, kota FROM pelanggan WHERE kota = NULL;
SELECT status, total FROM pesanan GROUP BY status;
UPDATE pesanan SET status = 'lunas';
SELECT * FROM pelanggan WHERE kota = "Jogja";
```

Jelaskan masalah di setiap baris.

## Soal 8: Pesan error

Apa yang terjadi kalau menjalankan perintah berikut, dan bagaimana API sebaiknya
menerjemahkannya ke status HTTP?

a. `INSERT INTO pelanggan (nama, email) VALUES ('Eko', 'budi@contoh.id');`
b. `INSERT INTO pesanan (pelanggan_id, total) VALUES (50, 10000);`

## Soal 9: Urutan eksekusi

Kenapa query ini error? Perbaiki.

```sql
SELECT nama, LENGTH(nama) AS panjang FROM pelanggan WHERE panjang > 4;
```
