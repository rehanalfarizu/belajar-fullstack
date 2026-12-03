# Kunci Bab 8. SQL Relasi: JOIN dan GROUP BY

[Kembali ke materi](materi.md)

## Level 1

```sql
SELECT a.nama, b.judul, p.jatuh_tempo
FROM peminjaman p
JOIN anggota a ON a.id = p.anggota_id
JOIN buku b ON b.id = p.buku_id
WHERE p.tanggal_kembali IS NULL
ORDER BY p.jatuh_tempo;

SELECT a.nama, count(p.id) AS jumlah
FROM anggota a
LEFT JOIN peminjaman p ON p.anggota_id = a.id
GROUP BY a.id, a.nama
ORDER BY jumlah DESC, a.nama;

SELECT b.judul, count(*) AS kali
FROM peminjaman p
JOIN buku b ON b.id = p.buku_id
GROUP BY b.id, b.judul
HAVING count(*) > 1
ORDER BY b.judul;
```

Kenapa `GROUP BY a.id, a.nama` dan bukan `a.nama` saja: dua anggota bisa punya nama yang sama. Kalau
dikelompokkan berdasarkan nama, keduanya tergabung jadi satu.

## Level 2

```sql
-- [1]
SELECT a.nama, b.judul, p.tanggal_kembali - p.jatuh_tempo AS hari_terlambat
FROM peminjaman p
JOIN anggota a ON a.id = p.anggota_id
JOIN buku b ON b.id = p.buku_id
WHERE p.tanggal_kembali > p.jatuh_tempo
ORDER BY hari_terlambat DESC;

-- [2]
SELECT a.nama, b.judul, DATE '2026-11-24' - p.jatuh_tempo AS hari_lewat
FROM peminjaman p
JOIN anggota a ON a.id = p.anggota_id
JOIN buku b ON b.id = p.buku_id
WHERE p.tanggal_kembali IS NULL AND p.jatuh_tempo < DATE '2026-11-24'
ORDER BY hari_lewat DESC;

-- [3]
SELECT a.nama
FROM anggota a
LEFT JOIN peminjaman p ON p.anggota_id = a.id
WHERE p.id IS NULL;

-- [4]
SELECT a.prodi, count(DISTINCT a.id) AS anggota, count(p.id) AS peminjaman
FROM anggota a
LEFT JOIN peminjaman p ON p.anggota_id = a.id
GROUP BY a.prodi
ORDER BY a.prodi;
```

[3] memakai pola **anti-join**: `LEFT JOIN`, lalu ambil yang pasangannya `NULL`. Cara lain yang sama
benarnya: `WHERE NOT EXISTS (SELECT 1 FROM peminjaman p WHERE p.anggota_id = a.id)`.

[4] adalah jebakan: setelah `JOIN`, Sari muncul 3 kali (sekali per peminjaman). `count(a.id)` akan
menghitung 3, bukan 1. `count(DISTINCT a.id)` menghitung anggota yang berbeda.

## Level 3

```sql
CREATE TABLE ulasan (
  id SERIAL PRIMARY KEY,
  anggota_id INTEGER NOT NULL REFERENCES anggota(id),
  buku_id INTEGER NOT NULL REFERENCES buku(id),
  nilai INTEGER NOT NULL CHECK (nilai BETWEEN 1 AND 5),
  komentar TEXT,
  dibuat TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (anggota_id, buku_id)
);
```

- `UNIQUE (anggota_id, buku_id)` berlaku untuk **pasangan**. Sari boleh mengulas banyak buku, dan satu buku
  boleh diulas banyak anggota, tapi pasangan yang sama tidak boleh dua kali.
- `TIMESTAMPTZ` menyimpan waktu lengkap dengan zona waktu. Untuk waktu kejadian, selalu pakai ini, bukan
  `TIMESTAMP` tanpa zona.
- `round(avg(nilai), 1)`: `avg` bilangan bulat menghasilkan desimal panjang (`4.5000000000000000`).

Aturan di tabel adalah pertahanan terakhir. Backend tetap memvalidasi dengan Zod (bab 6) supaya bisa
memberi pesan yang ramah, tapi kalau ada bug atau ada yang mengubah data langsung lewat psql, database
tetap menolak data yang salah.
