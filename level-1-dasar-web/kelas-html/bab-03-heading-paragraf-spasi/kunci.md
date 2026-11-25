# Kunci Bab 3. Heading, Paragraf, Spasi, dan Komentar

[Kembali ke materi](materi.md)

## Level 1

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resep Nasi Goreng</title>
</head>
<body>
  <!-- Dibuat 25 November 2026 -->
  <h1>Nasi Goreng Kampung</h1>
  <p>Nasi goreng sederhana yang bisa dibuat di kos dalam 15 menit.</p>

  <h2>Bahan</h2>
  <p>Nasi putih, bawang merah, bawang putih, cabai, kecap manis, telur, garam.</p>

  <h2>Cara Membuat</h2>
  <p>Tumis bumbu sampai harum, masukkan telur, lalu nasi dan kecap. Aduk sampai rata.</p>
</body>
</html>
```

(Bahan dan langkah sebaiknya berupa daftar. Itu dibahas di bab 5.)

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Himpunan Mahasiswa Informatika</title>
</head>
<body>
  <h1>Himpunan Mahasiswa Informatika</h1>

  <h2>Tentang</h2>
  <p>Organisasi mahasiswa yang mengadakan pelatihan dan kompetisi pemrograman.</p>

  <h2>Kepengurusan</h2>
  <h3>Periode 2024/2025</h3>
  <p>Saya menjadi anggota divisi pendidikan dan membantu pelatihan web dasar.</p>
  <h3>Periode 2025/2026</h3>
  <p>Saya menjadi koordinator divisi pendidikan.</p>

  <hr>

  <h2>Kontak</h2>
  <p>Gedung Mahasiswa Lantai 2<br>Jl. Contoh No. 1<br>Yogyakarta</p>
</body>
</html>
```

Kalau semua enter dihapus, tampilannya tetap sama, karena browser meringkas enter dan spasi. Yang
membuat baris baru hanyalah elemen block (`h1`, `h2`, `p`, `hr`) dan `br`.

## Level 3

```html
<p>Satu
dua     tiga</p>
<p>empat<br>lima</p><p>enam</p>
<!-- <p>tujuh</p> -->
```

Hasil di browser (sudah dicoba): **tiga** paragraf.

```
Satu dua tiga

empat
lima

enam
```

- Paragraf 1: enter dan lima spasi diringkas menjadi satu spasi.
- Paragraf 2: `br` membuat baris baru di dalam paragraf yang sama.
- Paragraf 3: walaupun ditulis menempel di baris yang sama dengan paragraf 2, `p` adalah block, jadi
  tetap tampil sebagai paragraf terpisah.
- "tujuh" tidak tampil karena berada di dalam komentar.
