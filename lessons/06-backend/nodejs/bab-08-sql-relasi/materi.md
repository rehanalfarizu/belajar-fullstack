# Bab 8. SQL Relasi: JOIN dan GROUP BY

> Prasyarat: [Bab 7](../bab-07-sql-dasar/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 8.1 Kenapa data dipecah ke beberapa tabel

Tabel `peminjaman` tidak menyimpan nama anggota dan judul buku, hanya **nomornya**:

```
peminjaman                         anggota                 buku
id | anggota_id | buku_id          id | nama               id | judul
 1 |          1 |       1    ───►   1 | Sari Wulandari ◄─   1 | Laskar Pelangi
 2 |          1 |       7    ───►   ...                     7 | Sapiens
```

Kalau nama Sari ditulis ulang di setiap peminjaman, mengganti nama berarti mengubah puluhan baris, dan
satu yang terlewat membuat data tidak konsisten. Dengan memecah tabel, setiap fakta disimpan **di satu
tempat**. Prinsip ini disebut **normalisasi**.

`anggota_id INTEGER REFERENCES anggota(id)` adalah **foreign key**: nilainya harus id yang benar-benar ada
di tabel `anggota`.

## 8.2 JOIN

Kode: `contoh/01-join.sql`

```
-- Peminjaman beserta nama anggota dan judul buku
SELECT p.id, a.nama, b.judul, p.tanggal_pinjam
FROM peminjaman p
JOIN anggota a ON a.id = p.anggota_id
JOIN buku b ON b.id = p.buku_id
ORDER BY p.tanggal_pinjam
LIMIT 4;
 id |      nama      |     judul      | tanggal_pinjam 
----+----------------+----------------+----------------
 10 | Sari Wulandari | Atomic Habits  | 2026-10-20
  7 | Budi Santoso   | Atomic Habits  | 2026-11-01
  1 | Sari Wulandari | Laskar Pelangi | 2026-11-02
  3 | Dodi Pratama   | Bumi Manusia   | 2026-11-05
(4 rows)

-- JOIN biasa: anggota tanpa peminjaman tidak muncul
SELECT a.nama, count(*) AS kali
FROM anggota a
JOIN peminjaman p ON p.anggota_id = a.id
GROUP BY a.nama
ORDER BY a.nama;
      nama      | kali 
----------------+------
 Ani Lestari    |    1
 Budi Santoso   |    2
 Dodi Pratama   |    2
 Rina Kusuma    |    2
 Sari Wulandari |    3
(5 rows)

-- LEFT JOIN: semua anggota tetap muncul
SELECT a.nama, count(p.id) AS kali
FROM anggota a
LEFT JOIN peminjaman p ON p.anggota_id = a.id
GROUP BY a.nama
ORDER BY a.nama;
      nama      | kali 
----------------+------
 Ani Lestari    |    1
 Budi Santoso   |    2
 Dodi Pratama   |    2
 Eko Saputra    |    0
 Rina Kusuma    |    2
 Sari Wulandari |    3
(6 rows)
```

| Bagian | Arti |
|---|---|
| `FROM peminjaman p` | `p` adalah nama pendek (*alias*) untuk tabel |
| `JOIN anggota a ON a.id = p.anggota_id` | Pasangkan setiap baris peminjaman dengan baris anggota yang id-nya cocok |
| `JOIN` (atau `INNER JOIN`) | Hanya baris yang punya pasangan |
| `LEFT JOIN` | Semua baris tabel kiri, walau tidak punya pasangan. Kolom pasangannya berisi `NULL`. |
| `count(p.id)` vs `count(*)` | `count(kolom)` tidak menghitung `NULL`. Dengan `LEFT JOIN`, Eko punya satu baris berisi `NULL`, jadi `count(*)` = 1 tapi `count(p.id)` = 0. |

Pertanyaan yang memakai kata "semua ..., termasuk yang belum pernah ..." hampir selalu berarti `LEFT JOIN`.

## 8.3 `HAVING` dan hitungan tanggal

Kode: `contoh/02-having.sql`

```
-- Penulis yang punya lebih dari satu buku
SELECT penulis, count(*) AS jumlah
FROM buku
GROUP BY penulis
HAVING count(*) > 1
ORDER BY penulis;
        penulis        | jumlah 
-----------------------+--------
 Andrea Hirata         |      2
 Pramoedya Ananta Toer |      2
(2 rows)

-- Lama pinjam (hari) untuk yang sudah kembali
SELECT b.judul, p.tanggal_kembali - p.tanggal_pinjam AS lama_hari
FROM peminjaman p
JOIN buku b ON b.id = p.buku_id
WHERE p.tanggal_kembali IS NOT NULL
ORDER BY lama_hari DESC
LIMIT 3;
     judul      | lama_hari 
----------------+-----------
 Atomic Habits  |        11
 Bumi Manusia   |        10
 Filosofi Teras |         7
(3 rows)
```

- `WHERE` menyaring **baris sebelum** dikelompokkan. `HAVING` menyaring **kelompok sesudah** dihitung.
  `WHERE count(*) > 1` tidak boleh, karena saat `WHERE` dijalankan, hitungan belum ada.
- `tanggal - tanggal` menghasilkan jumlah hari. `tanggal + 7` menambah 7 hari. `CURRENT_DATE` adalah
  tanggal hari ini.

Urutan SQL **dijalankan** berbeda dengan urutan **ditulis**:

```
ditulis:     SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT
dijalankan:  FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
```

Itulah sebabnya alias dari `SELECT` (`lama_hari`) boleh dipakai di `ORDER BY` tapi tidak di `WHERE`.

## 8.4 Foreign key menjaga data

Kode: `contoh/03-tolak.sql`

```
-- Menunjuk anggota yang tidak ada
INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo)
VALUES (99, 1, '2026-11-24', '2026-12-01');
ERROR:  insert or update on table "peminjaman" violates foreign key constraint "peminjaman_anggota_id_fkey"
DETAIL:  Key (anggota_id)=(99) is not present in table "anggota".
-- Menghapus buku yang masih dirujuk peminjaman
DELETE FROM buku WHERE id = 1;
ERROR:  update or delete on table "buku" violates foreign key constraint "peminjaman_buku_id_fkey" on table "peminjaman"
DETAIL:  Key (id)=(1) is still referenced from table "peminjaman".
```

Database menolak peminjaman untuk anggota yang tidak ada, dan menolak penghapusan buku yang masih punya
riwayat peminjaman. Pilihan lain saat mendefinisikan foreign key: `ON DELETE CASCADE` (ikut menghapus
peminjamannya) atau `ON DELETE SET NULL`. Untuk riwayat peminjaman, menolak adalah pilihan yang benar:
riwayat tidak boleh hilang diam-diam.

## Kesalahan umum

- Lupa `ON`, sehingga setiap baris dipasangkan dengan **semua** baris tabel lain (12 × 10 = 120 baris).
- `JOIN` biasa padahal butuh `LEFT JOIN`, sehingga data dengan hitungan 0 hilang dari laporan.
- `count(*)` setelah `LEFT JOIN`, sehingga yang 0 terhitung 1.
- Nama kolom ambigu (`id` ada di beberapa tabel). Selalu pakai alias: `p.id`, `a.id`.
- Filter kelompok di `WHERE`, bukan `HAVING`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-08-sql-relasi/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Gambar relasi

Tidak ada kode, jawab di `latihan/jawaban.md`.

Di kertas, gambar tiga tabel latihan beserta panah foreign key-nya. Lalu tulis dengan tangan hasil query terakhir `contoh/01-join.sql` sebelum menjalankannya.

**Selesai kalau:**
- [ ] Tebakan sama dengan hasil asli.

### Level 1: Menggabungkan tabel

File: [`latihan/01-join.sql`](latihan/01-join.sql), [`latihan/01-join.test.mjs`](latihan/01-join.test.mjs)

Satu query di bawah setiap penanda. Tanggal ditampilkan apa adanya (format `2026-11-17`).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Laporan petugas

File: [`latihan/02-laporan.sql`](latihan/02-laporan.sql), [`latihan/02-laporan.test.mjs`](latihan/02-laporan.test.mjs)

Laporan yang benar-benar dipakai petugas perpustakaan. Untuk "hari ini", pakai tanggal tetap `DATE '2026-11-24'` supaya hasil uji tidak berubah setiap hari. Di aplikasi sungguhan diganti `CURRENT_DATE`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Merancang tabel baru: ulasan

File: [`latihan/03-ulasan.sql`](latihan/03-ulasan.sql), [`latihan/03-ulasan.test.mjs`](latihan/03-ulasan.test.mjs)

Perpustakaan ingin anggota bisa memberi ulasan buku. Rancang tabel `ulasan`: setiap ulasan milik satu anggota dan satu buku (foreign key), punya `nilai` 1 sampai 5, `komentar` boleh kosong, dan waktu dibuat (`TIMESTAMPTZ`, otomatis diisi saat ini). Satu anggota hanya boleh mengulas satu buku sekali. Uji akan mencoba memasukkan data yang melanggar setiap aturan dan memastikan database menolaknya.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Data dipecah ke tabel, dihubungkan foreign key, digabung kembali dengan `JOIN`.
- `LEFT JOIN` + `count(kolom)` untuk "termasuk yang nol".
- `WHERE` sebelum kelompok, `HAVING` sesudahnya.

Berikutnya: [Bab 9. Node.js + PostgreSQL](../bab-09-node-dan-postgresql/materi.md)
