# Bab 7. SQL Dasar dengan PostgreSQL

> Prasyarat: [Bab 6](../bab-06-validasi-zod/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sampai bab 6, data hilang setiap server dimatikan, karena disimpan di array. Aplikasi sungguhan menyimpan
data di **database**. Kelas ini memakai **PostgreSQL**, database relasional yang paling banyak diminta di
lowongan backend dan gratis.

## 7.1 Menyalakan PostgreSQL dengan Docker (sekali saja)

Repo ini memakai standar yang sama dengan kebanyakan tim: layanan pendukung seperti database dijalankan
dengan **Docker**, bukan dipasang langsung ke laptop (dan bukan lewat XAMPP/Laragon). Semua orang di tim
mendapat versi database yang sama persis, dan laptop tetap bersih. Penjelasan lengkapnya di
[docs/computer-science/standar-lingkungan.md](../../../../docs/computer-science/standar-lingkungan.md).

1. Pasang **Docker Desktop** (docker.com/products/docker-desktop), buka aplikasinya sampai ikon paus di
   menu bar berhenti bergerak.
2. Dari **folder root repo** (yang berisi `compose.yaml`):

   ```bash
   docker compose up -d
   docker compose ps          # tunggu sampai db berstatus "healthy"
   ```

3. Isi database dengan data latihan, dari folder `lessons/06-backend/nodejs` (salin `.env.example` menjadi `.env` dulu
   kalau belum):

   ```bash
   cd lessons/06-backend/nodejs
   npm run seed
   ```

Hasilnya: `Database siap: 12 buku, 6 anggota.` Jalankan `npm run seed` lagi kapan pun data latihan
berantakan. Perintah itu menghapus dan membuat ulang semua tabel.

**pgAdmin** (tampilan grafis untuk database) ikut menyala di `http://localhost:5050`. Server "Lokal
(Docker)" sudah terdaftar. Saat diminta password, isi `belajar`.

| Perintah | Arti |
|---|---|
| `docker compose up -d` | Nyalakan database dan pgAdmin di latar belakang |
| `docker compose stop` | Matikan (data tetap ada). Lakukan setelah belajar supaya RAM tidak terpakai. |
| `docker compose logs db` | Lihat log database kalau ada masalah |
| `docker compose down -v` | Hapus semuanya **termasuk data** |

Kalau sudah terlanjur memasang PostgreSQL lewat Homebrew, matikan dulu (`brew services stop postgresql@17`),
karena keduanya berebut port 5432.

## 7.2 Tabel, baris, kolom

Buka [`data/perpustakaan.sql`](../data/perpustakaan.sql). Database latihan punya tiga tabel utama (tabel keempat, `pengguna`, baru dipakai di bab 10):

```
anggota                    buku                           peminjaman
──────────────             ───────────────────            ─────────────────────
id        (kunci)          id        (kunci)              id
nama                       judul                          anggota_id  → anggota.id
nim       (unik)           penulis                        buku_id     → buku.id
prodi                      kategori  (fiksi/nonfiksi/     tanggal_pinjam
                                      teknologi)          jatuh_tempo
                           tahun                          tanggal_kembali (kosong
                           stok      (≥ 0)                                = belum kembali)
```

Bandingkan dengan array objek di Kelas JavaScript: **tabel** = array, **baris** = satu objek,
**kolom** = satu properti. Bedanya, database menjaga aturan: `stok` tidak bisa negatif, `nim` tidak bisa
kembar, `kategori` hanya tiga pilihan.

| Bagian `CREATE TABLE` | Arti |
|---|---|
| `id SERIAL PRIMARY KEY` | Nomor otomatis 1, 2, 3, ... yang unik untuk setiap baris |
| `TEXT`, `INTEGER`, `DATE` | Tipe data kolom |
| `NOT NULL` | Wajib diisi |
| `UNIQUE` | Tidak boleh ada nilai kembar |
| `CHECK (stok >= 0)` | Aturan bebas yang harus selalu benar |
| `REFERENCES anggota(id)` | Harus menunjuk baris yang ada di tabel lain (bab 8) |

## 7.3 Membaca data: `SELECT`

Cara mencoba: buka konsol database dengan `docker compose exec db psql -U belajar -d perpus` (dari root
repo), lalu ketik query diakhiri `;`. Keluar dengan `\q`. Untuk menjalankan satu file (dari root repo):
`docker compose exec -T db psql -U belajar -d perpus -a < lessons/06-backend/nodejs/bab-07-sql-dasar/contoh/01-select.sql`.
Atau buka Query Tool di pgAdmin dan tempel isinya.

Kode: `contoh/01-select.sql`. Hasilnya (`-a` menampilkan query sebelum hasilnya):

```
-- Semua kolom, semua baris
SELECT * FROM buku LIMIT 3;
 id |     judul      |        penulis        | kategori | tahun | stok 
----+----------------+-----------------------+----------+-------+------
  1 | Laskar Pelangi | Andrea Hirata         | fiksi    |  2005 |    3
  2 | Sang Pemimpi   | Andrea Hirata         | fiksi    |  2006 |    0
  3 | Bumi Manusia   | Pramoedya Ananta Toer | fiksi    |  1980 |    2
(3 rows)

-- Kolom tertentu, disaring, diurutkan
SELECT judul, tahun FROM buku
WHERE kategori = 'fiksi' AND stok > 0
ORDER BY tahun DESC;
        judul         | tahun 
----------------------+-------
 Laskar Pelangi       |  2005
 Ronggeng Dukuh Paruk |  1982
 Anak Semua Bangsa    |  1981
 Bumi Manusia         |  1980
(4 rows)

-- Pencarian teks tanpa beda huruf besar
SELECT judul, penulis FROM buku WHERE penulis ILIKE '%hirata%';
     judul      |    penulis    
----------------+---------------
 Laskar Pelangi | Andrea Hirata
 Sang Pemimpi   | Andrea Hirata
(2 rows)

-- Halaman 2 jika satu halaman berisi 4 judul
SELECT id, judul FROM buku ORDER BY judul LIMIT 4 OFFSET 4;
 id |        judul        
----+---------------------
 10 | Clean Code
 11 | Eloquent JavaScript
  8 | Filosofi Teras
  1 | Laskar Pelangi
(4 rows)
```

| Bagian | Arti | Padanan JavaScript |
|---|---|---|
| `SELECT kolom` | Kolom yang diambil | `map` |
| `FROM tabel` | Dari tabel mana | array-nya |
| `WHERE syarat` | Saring baris | `filter` |
| `ORDER BY kolom DESC` | Urutkan (`ASC` naik, bawaan) | `toSorted` |
| `LIMIT n OFFSET m` | Ambil `n` baris setelah melewati `m` | `slice(m, m + n)` |
| `ILIKE '%teks%'` | Mengandung teks, tanpa beda huruf besar. `%` = karakter apa pun. | `toLowerCase().includes()` |

Teks di SQL memakai **kutip tunggal** `'fiksi'`. Kutip ganda dipakai untuk nama kolom.

## 7.4 Merangkum: fungsi agregat dan `GROUP BY`

Kode: `contoh/02-agregat.sql`

```
SELECT count(*) AS jumlah_judul, sum(stok) AS total_stok FROM buku;
 jumlah_judul | total_stok 
--------------+------------
           12 |         19
(1 row)

SELECT kategori, count(*) AS jumlah, min(tahun) AS tertua, max(tahun) AS terbaru
FROM buku
GROUP BY kategori
ORDER BY kategori;
 kategori  | jumlah | tertua | terbaru 
-----------+--------+--------+---------
 fiksi     |      6 |   1980 |    2009
 nonfiksi  |      3 |   2011 |    2018
 teknologi |      3 |   2008 |    2018
(3 rows)
```

| Fungsi | Arti |
|---|---|
| `count(*)` | Jumlah baris |
| `sum(kolom)`, `avg(kolom)` | Jumlah dan rata-rata |
| `min(kolom)`, `max(kolom)` | Terkecil dan terbesar |
| `GROUP BY kolom` | Kelompokkan dulu, lalu hitung per kelompok (seperti `reduce` ke objek per kategori) |

Setiap kolom di `SELECT` yang bukan fungsi agregat **harus** ada di `GROUP BY`.

## 7.5 Mengubah data

Kode: `contoh/03-ubah.sql`

```
INSERT INTO buku (judul, penulis, kategori, tahun, stok)
VALUES ('Laut Bercerita', 'Leila S. Chudori', 'fiksi', 2017, 2)
RETURNING id, judul;
 id |     judul      
----+----------------
 13 | Laut Bercerita
(1 row)

INSERT 0 1
UPDATE buku SET stok = stok + 1 WHERE judul = 'Sang Pemimpi' RETURNING judul, stok;
    judul     | stok 
--------------+------
 Sang Pemimpi |    1
(1 row)

UPDATE 1
DELETE FROM buku WHERE judul = 'Laut Bercerita' RETURNING id;
 id 
----
 13
(1 row)

DELETE 1
-- Aturan tabel menolak data yang salah
INSERT INTO buku (judul, penulis, kategori, stok) VALUES ('Coba', 'Saya', 'komik', 1);
ERROR:  new row for relation "buku" violates check constraint "buku_kategori_check"
DETAIL:  Failing row contains (14, Coba, Saya, komik, null, 1).
UPDATE buku SET stok = -1 WHERE id = 1;
ERROR:  new row for relation "buku" violates check constraint "buku_stok_check"
DETAIL:  Failing row contains (1, Laskar Pelangi, Andrea Hirata, fiksi, 2005, -1).
```

| Perintah | Arti |
|---|---|
| `INSERT INTO t (kolom) VALUES (...)` | Tambah baris. `id` tidak diisi, dibuat otomatis. |
| `UPDATE t SET kolom = nilai WHERE ...` | Ubah baris yang cocok |
| `DELETE FROM t WHERE ...` | Hapus baris yang cocok |
| `RETURNING kolom` | Kembalikan baris yang baru diubah, sehingga tidak perlu `SELECT` lagi |

**Bahaya terbesar:** `UPDATE` atau `DELETE` **tanpa `WHERE`** mengubah atau menghapus **semua** baris.
Biasakan menulis `WHERE` lebih dulu, atau coba sebagai `SELECT` dengan `WHERE` yang sama untuk melihat
baris mana yang kena.

Dua perintah terakhir ditolak database. Ini keunggulan aturan di tabel: walau kode backend-mu lupa
memvalidasi, data yang salah tetap tidak bisa masuk.

## Kesalahan umum

- Kutip ganda untuk teks: `WHERE kategori = "fiksi"` dibaca sebagai nama kolom `fiksi`.
- Lupa `;` di psql, sehingga query tidak dijalankan dan prompt berubah menjadi `perpus->`.
- `= NULL`. Untuk nilai kosong pakai `IS NULL` / `IS NOT NULL`.
- `UPDATE`/`DELETE` tanpa `WHERE`.
- `LIMIT` tanpa `ORDER BY`: urutan baris tidak dijamin.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-07-sql-dasar/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Siapkan database

File: [`latihan/00-pemanasan.sql`](latihan/00-pemanasan.sql)

Nyalakan database dengan `docker compose up -d`, jalankan `npm run seed`. Masuk ke `psql` (`docker compose exec db psql -U belajar -d perpus`), ketik `\dt` (daftar tabel) dan `\d buku` (struktur tabel buku), lalu ketik ulang semua query `contoh/01-select.sql` satu per satu.

**Selesai kalau:**
- [ ] `npm run seed` menampilkan `Database siap: 12 buku, 6 anggota.`

### Level 1: Membaca katalog

File: [`latihan/01-select.sql`](latihan/01-select.sql), [`latihan/01-select.test.mjs`](latihan/01-select.test.mjs)

Tulis satu query di bawah setiap penanda `-- [n]`. Penanda jangan dihapus. Uji membandingkan nilai hasil (urutan kolom dan baris harus sama, nama kolom bebas). Data dibuat ulang otomatis sebelum diuji.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Merangkum katalog

File: [`latihan/02-agregat.sql`](latihan/02-agregat.sql), [`latihan/02-agregat.test.mjs`](latihan/02-agregat.test.mjs)

Sama seperti Level 1: satu query di bawah setiap penanda.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Mengubah data dengan aman

File: [`latihan/03-ubah.sql`](latihan/03-ubah.sql), [`latihan/03-ubah.test.mjs`](latihan/03-ubah.test.mjs)

Setiap query wajib memakai `RETURNING` dengan kolom yang diminta. Query dijalankan berurutan dari [1] sampai [4]. Setelah selesai, coba sendiri di psql: masukkan buku dengan stok -1, dan anggota dengan NIM yang sudah ada. Salin kedua pesan error ke `jawaban.md` dan jelaskan aturan mana yang menolak.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Tabel = array objek yang dijaga aturan (`NOT NULL`, `UNIQUE`, `CHECK`).
- `SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT`.
- Agregat dan `GROUP BY` untuk merangkum.
- `INSERT`/`UPDATE`/`DELETE` dengan `RETURNING`, dan selalu periksa `WHERE`.

Berikutnya: [Bab 8. SQL relasi](../bab-08-sql-relasi/materi.md)
