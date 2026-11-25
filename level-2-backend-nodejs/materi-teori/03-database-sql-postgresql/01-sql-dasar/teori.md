# SQL Dasar: Menyimpan dan Bertanya ke Database

> Waktu baca: 35 menit. Buka `psql` (atau pgAdmin/DBeaver), buat database latihan, lalu ketik
> setiap query. Semua hasil di bawah diambil dari PostgreSQL 16 sungguhan.
>
> Prasyarat: PostgreSQL sudah terpasang
> ([panduan install](../../../software/02-postgresql-install.md)).

## Kenapa ini penting

Data di array hilang saat server dimatikan. Aplikasi sungguhan menyimpan data di **database**,
dan cara bertanya ke database relasional adalah **SQL**.

SQL adalah keterampilan yang paling awet di dunia kerja: dipakai di backend Node, di Laravel,
dan menjadi tes utama untuk posisi **data analyst**, jalur cadanganmu. Banyak tes teknis junior
berisi "tulis query untuk ...". Kalau kamu menguasai topik ini, satu kaki sudah berdiri di dua
jalur karier sekaligus.

## Gambaran besar

- **Database** berisi beberapa **tabel**.
- **Tabel** seperti sheet Excel dengan aturan ketat: setiap **kolom** punya nama dan tipe tetap,
  setiap **baris** adalah satu data.
- Tabel saling terhubung lewat **kunci** (*key*).

Kita pakai dua tabel untuk seluruh topik ini:

```sql
CREATE TABLE pelanggan (
  id    SERIAL PRIMARY KEY,
  nama  VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  kota  VARCHAR(50)
);

CREATE TABLE pesanan (
  id           SERIAL PRIMARY KEY,
  pelanggan_id INTEGER NOT NULL REFERENCES pelanggan(id),
  total        INTEGER NOT NULL CHECK (total >= 0),
  status       VARCHAR(20) NOT NULL DEFAULT 'menunggu',
  dibuat_pada  TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

| Bagian | Arti |
|---|---|
| `SERIAL` | Angka yang dibuat otomatis: 1, 2, 3, ... |
| `PRIMARY KEY` | Identitas unik setiap baris (seperti `id` di topik CRUD) |
| `NOT NULL` | Wajib diisi |
| `UNIQUE` | Tidak boleh kembar (dua akun tidak boleh memakai email yang sama) |
| `REFERENCES pelanggan(id)` | **Foreign key**: harus menunjuk ke pelanggan yang benar-benar ada |
| `CHECK (total >= 0)` | Aturan tambahan yang dicek database |
| `DEFAULT` | Nilai otomatis kalau tidak diisi |

Aturan-aturan ini (*constraint*) adalah **pertahanan terakhir**. Walaupun kode backend-mu ada
bug, database menolak data yang melanggar aturan.

## Mengisi data: `INSERT`

```sql
INSERT INTO pelanggan (nama, email, kota) VALUES
  ('Andi', 'andi@contoh.id', 'Jogja'),
  ('Budi', 'budi@contoh.id', 'Solo'),
  ('Citra', 'citra@contoh.id', 'Jogja'),
  ('Dewi', 'dewi@contoh.id', NULL);

INSERT INTO pesanan (pelanggan_id, total, status) VALUES
  (1, 45000, 'lunas'),
  (1, 120000, 'menunggu'),
  (2, 30000, 'lunas'),
  (3, 75000, 'lunas'),
  (3, 20000, 'batal');
```

Teks memakai tanda kutip **tunggal**. `id` dan `dibuat_pada` tidak ditulis karena terisi otomatis.

## Bertanya: `SELECT`

### Memilih kolom dan menyaring baris

```sql
SELECT nama, kota FROM pelanggan WHERE kota = 'Jogja';
```

```text
 nama  | kota
-------+-------
 Andi  | Jogja
 Citra | Jogja
```

Operator di `WHERE`: `=`, `<>` (tidak sama), `>`, `<`, `>=`, `<=`, `AND`, `OR`, `NOT`, ditambah:

```sql
WHERE status IN ('lunas', 'batal')      -- salah satu dari daftar
WHERE total BETWEEN 20000 AND 50000     -- termasuk batasnya
WHERE nama ILIKE 'c%'                   -- diawali c/C (% = huruf apa saja)
WHERE kota IS NULL                      -- kosong
```

### Jebakan `NULL`

```sql
SELECT nama FROM pelanggan WHERE kota = NULL;   -- 0 baris!
SELECT nama FROM pelanggan WHERE kota IS NULL;  -- Dewi
```

`NULL` berarti "tidak diketahui", jadi `kota = NULL` tidak pernah benar. Selalu pakai `IS NULL`
atau `IS NOT NULL`.

### Mengurutkan dan membatasi

```sql
SELECT id, total FROM pesanan ORDER BY total DESC LIMIT 2;
```

```text
 id | total
----+--------
  2 | 120000
  4 |  75000
```

`ASC` kecil ke besar (bawaan), `DESC` besar ke kecil. `LIMIT 10 OFFSET 20` dipakai untuk
halaman ketiga dari daftar yang berisi 10 per halaman.

## Merangkum: fungsi agregat dan `GROUP BY`

```sql
SELECT COUNT(*) AS jumlah, SUM(total) AS omzet, AVG(total)::int AS rata
FROM pesanan
WHERE status = 'lunas';
```

```text
 jumlah | omzet  | rata
--------+--------+-------
      3 | 150000 | 50000
```

`GROUP BY` membuat satu baris ringkasan **per kelompok**:

```sql
SELECT status, COUNT(*) AS jumlah, SUM(total) AS total
FROM pesanan
GROUP BY status
ORDER BY status;
```

```text
  status  | jumlah | total
----------+--------+--------
 batal    |      1 |  20000
 lunas    |      3 | 150000
 menunggu |      1 | 120000
```

Aturan: setiap kolom di `SELECT` harus ada di `GROUP BY` **atau** dibungkus fungsi agregat.

### `WHERE` atau `HAVING`?

```sql
SELECT pelanggan_id, SUM(total) AS belanja
FROM pesanan
WHERE status <> 'batal'          -- saring BARIS sebelum dikelompokkan
GROUP BY pelanggan_id
HAVING SUM(total) > 50000        -- saring KELOMPOK setelah dihitung
ORDER BY pelanggan_id;
```

```text
 pelanggan_id | belanja
--------------+---------
            1 |  165000
            3 |   75000
```

`COUNT(*)` menghitung baris, `COUNT(kolom)` hanya menghitung yang tidak `NULL`. Di data kita,
`COUNT(*)` pelanggan = 4, `COUNT(kota)` = 3.

## Menggabungkan tabel: `JOIN`

Tabel `pesanan` hanya menyimpan `pelanggan_id`. Untuk menampilkan nama pelanggan, gabungkan:

```sql
SELECT p.id, pl.nama, p.total, p.status
FROM pesanan p
JOIN pelanggan pl ON pl.id = p.pelanggan_id
ORDER BY p.id;
```

```text
 id | nama  | total  |  status
----+-------+--------+----------
  1 | Andi  |  45000 | lunas
  2 | Andi  | 120000 | menunggu
  3 | Budi  |  30000 | lunas
  4 | Citra |  75000 | lunas
  5 | Citra |  20000 | batal
```

`p` dan `pl` adalah nama pendek (*alias*) supaya query tidak terlalu panjang. `ON` menyebut
kolom yang dicocokkan, biasanya foreign key dengan primary key.

### `JOIN` atau `LEFT JOIN`?

```sql
SELECT pl.nama, COUNT(p.id) AS jumlah_pesanan
FROM pelanggan pl
LEFT JOIN pesanan p ON p.pelanggan_id = pl.id
GROUP BY pl.nama
ORDER BY pl.nama;
```

```text
 nama  | jumlah_pesanan
-------+----------------
 Andi  |              2
 Budi  |              1
 Citra |              2
 Dewi  |              0
```

- `JOIN` (*inner join*): hanya baris yang **punya pasangan** di kedua tabel. Dewi tidak muncul.
- `LEFT JOIN`: **semua** baris tabel kiri, walau tidak punya pasangan. Dewi muncul dengan 0.

Pertanyaan "pelanggan yang belum pernah memesan" atau "produk yang belum pernah terjual" selalu
butuh `LEFT JOIN`.

## Mengubah dan menghapus

```sql
UPDATE pesanan SET status = 'dikirim' WHERE id = 2;
DELETE FROM pesanan WHERE id = 5;
```

**Selalu tulis `WHERE`.** `UPDATE pesanan SET status = 'dikirim';` tanpa `WHERE` mengubah
**semua** pesanan. Kebiasaan aman: jalankan dulu `SELECT ... WHERE ...` yang sama untuk melihat
baris mana yang kena, baru ganti menjadi `UPDATE` atau `DELETE`. Atau bungkus dengan transaksi:

```sql
BEGIN;
UPDATE pesanan SET status = 'dikirim' WHERE id = 2;
SELECT id, status FROM pesanan;  -- cek dulu
COMMIT;                          -- simpan, atau ROLLBACK; untuk membatalkan
```

## Database menolak data yang salah

Hasil nyata saat aturan dilanggar:

| Percobaan | Pesan PostgreSQL |
|---|---|
| Email kembar | `duplicate key value violates unique constraint "pelanggan_email_key"` |
| `pelanggan_id` 99 yang tidak ada | `violates foreign key constraint "pesanan_pelanggan_id_fkey"` |
| `total` −5 | `violates check constraint "pesanan_total_check"` |
| `nama` tidak diisi | `null value in column "nama" ... violates not-null constraint` |
| Menghapus pelanggan yang masih punya pesanan | `Key (id)=(1) is still referenced from table "pesanan"` |

Di API, pesan-pesan ini diterjemahkan menjadi status yang sesuai. Misalnya email kembar menjadi
`409 Conflict`, bukan `500`.

## Urutan SQL dijalankan

Kamu menulis `SELECT` di awal, tapi database menjalankannya hampir terakhir:

```text
FROM / JOIN  →  WHERE  →  GROUP BY  →  HAVING  →  SELECT  →  ORDER BY  →  LIMIT
```

Ini menjelaskan kenapa `WHERE` tidak bisa memakai alias dari `SELECT`:

```sql
SELECT total * 2 AS dobel FROM pesanan WHERE dobel > 100000;
-- ERROR: column "dobel" does not exist
```

Saat `WHERE` dijalankan, `dobel` belum dibuat. Tulis ulang ekspresinya: `WHERE total * 2 > 100000`.

## Kesalahan umum

- **`= NULL`** alih-alih `IS NULL`.
- **`UPDATE`/`DELETE` tanpa `WHERE`.**
- **Kolom di `SELECT` yang tidak ada di `GROUP BY`** dan bukan agregat.
- **`WHERE` untuk menyaring hasil agregat** (harusnya `HAVING`).
- **`JOIN` biasa** saat butuh data yang tidak punya pasangan (harusnya `LEFT JOIN`).
- **Tanda kutip ganda untuk teks.** Di PostgreSQL, `"Jogja"` berarti nama kolom, bukan teks.

## Ringkasan

- Tabel punya kolom bertipe dan constraint: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `REFERENCES`, `CHECK`.
- `SELECT kolom FROM tabel WHERE ... ORDER BY ... LIMIT ...`.
- `COUNT`, `SUM`, `AVG` + `GROUP BY`; `WHERE` sebelum dikelompokkan, `HAVING` sesudahnya.
- `JOIN` untuk yang berpasangan, `LEFT JOIN` untuk semua dari tabel kiri.
- `UPDATE`/`DELETE` selalu dengan `WHERE`; cek dulu dengan `SELECT` atau transaksi.

## Lanjut

- Latihan wajib Minggu 10: tulis 20 query sendiri di `psql`.
- Praktikum membaca ERD: [membaca ERD](../../../../level-0-dasar-engineering/materi-praktikum/01-latihan-membaca-dokumen/soal/01-membaca-erd.md).
- Topik berikutnya: [Node dan PostgreSQL](../02-node-dan-postgresql/teori.md).
