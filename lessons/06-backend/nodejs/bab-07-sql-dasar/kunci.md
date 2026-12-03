# Kunci Bab 7. SQL Dasar dengan PostgreSQL

[Kembali ke materi](materi.md)

## Level 1

```sql
SELECT judul, tahun FROM buku WHERE kategori = 'teknologi' ORDER BY tahun;

SELECT judul FROM buku WHERE stok = 0 ORDER BY judul;

SELECT judul, tahun FROM buku ORDER BY tahun DESC, judul LIMIT 3;

SELECT judul FROM buku WHERE penulis ILIKE '%toer%' ORDER BY judul;
```

Pada [3], `ORDER BY tahun DESC, judul` mengurutkan berdasarkan tahun dulu, lalu judul untuk tahun yang
sama. Tanpa urutan kedua, tiga buku 2018 bisa keluar dalam urutan acak, sehingga `LIMIT 3` tidak
menjamin hasil yang sama setiap kali.

## Level 2

```sql
SELECT count(*), sum(stok) FROM buku;

SELECT kategori, count(*), sum(stok) FROM buku GROUP BY kategori ORDER BY kategori;

SELECT min(tahun), max(tahun) FROM buku;

SELECT judul FROM buku ORDER BY judul LIMIT 5 OFFSET 5;
```

Rumus halaman: `OFFSET (halaman - 1) * per`. Sama dengan `slice` di kunci bab 4.

## Level 3

```sql
INSERT INTO buku (judul, penulis, kategori, tahun, stok)
VALUES ('Refactoring', 'Martin Fowler', 'teknologi', 2018, 2)
RETURNING id, judul;

UPDATE buku SET stok = stok + 3 WHERE judul = 'Sang Pemimpi' RETURNING judul, stok;

DELETE FROM buku WHERE kategori = 'teknologi' AND stok = 0 RETURNING judul;

UPDATE buku SET stok = stok + 1 WHERE kategori = 'fiksi' AND tahun < 1985 RETURNING judul, stok;
```

`SET stok = stok + 3` dihitung oleh database dari nilai saat itu. Ini lebih aman daripada membaca stok
dulu di Node, menambah 3, lalu menulis kembali: kalau dua orang melakukannya bersamaan, salah satu
tambahan bisa hilang. Bab 9 membahas ini lebih jauh.

[3] berhasil karena "Basis Data" belum pernah dipinjam. Coba hapus buku yang pernah dipinjam, misalnya
`DELETE FROM buku WHERE id = 1;`. Database menolaknya (bab 8).

Pesan error yang dicari di percobaan:

```
ERROR:  new row for relation "buku" violates check constraint "buku_stok_check"
ERROR:  duplicate key value violates unique constraint "anggota_nim_key"
```

Nama aturan (`buku_stok_check`, `anggota_nim_key`) dibuat otomatis oleh PostgreSQL. Di bab 9, kode
error-nya (`23514` untuk CHECK, `23505` untuk UNIQUE) dipakai untuk menjawab 400 atau 409.
