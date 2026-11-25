# Kunci Jawaban: SQL Dasar

Semua query dan hasilnya sudah dijalankan di PostgreSQL 16 dengan data awal dari teori.

---

## Soal 1

a. `REFERENCES` (foreign key), misalnya `pelanggan_id INTEGER NOT NULL REFERENCES pelanggan(id)`
b. `UNIQUE`
c. `CHECK (stok >= 0)`
d. `DEFAULT 'menunggu'`
e. `NOT NULL`

## Soal 2

```sql
-- a
SELECT nama, email FROM pelanggan WHERE kota = 'Solo';
-- Budi | budi@contoh.id

-- b
SELECT id, total FROM pesanan WHERE total > 40000 ORDER BY total DESC;
-- 2 | 120000
-- 4 |  75000
-- 1 |  45000

-- c
SELECT COUNT(*) FROM pesanan WHERE status <> 'batal';
-- 4

-- d
SELECT nama FROM pelanggan WHERE kota IS NULL;
-- Dewi
```

## Soal 3

```text
 pelanggan_id | jumlah
--------------+--------
            1 |      2
            3 |      2
            2 |      1
```

Pelanggan 4 (Dewi) tidak muncul karena tidak punya baris di `pesanan`. Kalau ingin Dewi muncul
dengan 0, butuh `LEFT JOIN` dari tabel `pelanggan`.

## Soal 4

```sql
SELECT kota, COUNT(*) AS jumlah
FROM pelanggan
GROUP BY kota
HAVING COUNT(*) > 1;
-- Jogja | 2
```

Syaratnya berlaku untuk **hasil hitungan per kelompok**, yang baru ada setelah `GROUP BY`.
`WHERE` dijalankan sebelum pengelompokan, jadi belum tahu jumlah per kota.

## Soal 5

```sql
-- a
SELECT pl.nama, p.total
FROM pesanan p
JOIN pelanggan pl ON pl.id = p.pelanggan_id
WHERE p.status = 'lunas';
-- Andi 45000, Budi 30000, Citra 75000

-- b
SELECT pl.nama
FROM pelanggan pl
LEFT JOIN pesanan p ON p.pelanggan_id = pl.id
WHERE p.id IS NULL;
-- Dewi
```

Untuk b: dengan `LEFT JOIN`, pelanggan tanpa pesanan tetap muncul dengan kolom pesanan berisi
`NULL`. `WHERE p.id IS NULL` menyaring tepat mereka. Cara lain yang juga benar:
`WHERE NOT EXISTS (SELECT 1 FROM pesanan p WHERE p.pelanggan_id = pl.id)`.

## Soal 6

```sql
SELECT pl.nama, COALESCE(SUM(p.total), 0) AS belanja
FROM pelanggan pl
LEFT JOIN pesanan p
  ON p.pelanggan_id = pl.id AND p.status <> 'batal'
GROUP BY pl.id, pl.nama
ORDER BY belanja DESC;
```

```text
 nama  | belanja
-------+---------
 Andi  |  165000
 Citra |   75000
 Budi  |   30000
 Dewi  |       0
```

Jebakannya: kalau syarat `p.status <> 'batal'` ditaruh di `WHERE`, Dewi **hilang**. Baris Dewi
punya `p.status` bernilai `NULL`, dan `NULL <> 'batal'` tidak bernilai benar, sehingga baris
itu tersaring. Syarat untuk tabel kanan di `LEFT JOIN` ditaruh di `ON`.

## Soal 7

1. `kota = NULL` tidak pernah benar → 0 baris. Pakai `kota IS NULL`.
2. `total` tidak ada di `GROUP BY` dan bukan agregat. PostgreSQL menolak:
   `column "pesanan.total" must appear in the GROUP BY clause or be used in an aggregate function`.
   Misalnya ganti dengan `SUM(total)`.
3. `UPDATE` tanpa `WHERE`: **semua** pesanan menjadi lunas, termasuk yang batal.
4. `"Jogja"` dengan tanda kutip ganda dianggap **nama kolom** dan menghasilkan error
   `column "Jogja" does not exist`. Teks memakai kutip tunggal: `'Jogja'`.

## Soal 8

a. Ditolak: `duplicate key value violates unique constraint "pelanggan_email_key"`. API
   sebaiknya membalas **409 Conflict** dengan pesan "Email sudah terdaftar".
b. Ditolak: `violates foreign key constraint "pesanan_pelanggan_id_fkey"`. Biasanya ini berarti
   klien mengirim id pelanggan yang tidak ada: balas **400** (atau **404**, "Pelanggan tidak
   ditemukan"). Lebih baik lagi, cek dulu keberadaan pelanggan di service sebelum `INSERT`.

Jangan membalas keduanya dengan 500: itu kesalahan input, bukan server rusak.

## Soal 9

`WHERE` dijalankan **sebelum** `SELECT`, jadi alias `panjang` belum ada:
`column "panjang" does not exist`.

```sql
SELECT nama, LENGTH(nama) AS panjang
FROM pelanggan
WHERE LENGTH(nama) > 4;
-- Citra | 5
```
