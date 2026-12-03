# Kunci Bab 7. Gambar

[Kembali ke materi](materi.md)

Nama file gambar di bawah hanya contoh. Ganti dengan file milikmu, dan sesuaikan `width`/`height`
dengan ukuran asli file (klik kanan file → Properties/Get Info, atau buka di browser lalu Inspect).

## Level 1

```html
<img src="gambar/saya.jpg" alt="Saya tersenyum di depan gedung kampus" width="800" height="1000">
```

`alt` menjelaskan isi foto, bukan "foto saya". Kalau `src` sengaja disalahkan, ikon gambar rusak dan
teks alt tampil.

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galeri</title>
  <link rel="icon" href="gambar/ikon.png" type="image/png">
</head>
<body>
  <h1>Galeri Kampus</h1>

  <figure>
    <img src="gambar/perpus.jpg" alt="Ruang baca perpustakaan yang ramai saat ujian" width="1200" height="800"
      style="width: 300px; height: auto;">
    <figcaption>Ruang baca saat minggu ujian.</figcaption>
  </figure>

  <figure>
    <img src="gambar/lab.jpg" alt="Laboratorium komputer dengan deretan monitor" width="1200" height="800"
      style="width: 300px; height: auto;">
    <figcaption>Laboratorium komputer lantai 3.</figcaption>
  </figure>

  <figure>
    <img src="gambar/taman.jpg" alt="Mahasiswa berdiskusi di taman kampus" width="1200" height="900"
      style="width: 300px; height: auto;" loading="lazy">
    <figcaption>Taman tempat diskusi kelompok.</figcaption>
  </figure>
</body>
</html>
```

## Level 3

```html
<picture>
  <source media="(min-width: 1000px)" srcset="gambar/banner-lebar.jpg">
  <source media="(min-width: 600px)" srcset="gambar/banner-sedang.jpg">
  <img src="gambar/banner-persegi.jpg" alt="Gedung kampus dari halaman depan" width="800" height="800"
    style="max-width: 100%; height: auto;">
</picture>
```

| Lebar jendela | Gambar |
|---|---|
| 1000 piksel atau lebih | `banner-lebar.jpg` |
| 600–999 piksel | `banner-sedang.jpg` |
| Kurang dari 600 piksel | `banner-persegi.jpg` |

**Kenapa urutan penting:** browser memeriksa `source` dari atas dan memakai yang **pertama** cocok. Kalau
`min-width: 600px` ditaruh di atas, layar 1200 piksel juga cocok dengan syarat itu (1200 ≥ 600), sehingga
gambar lebar tidak pernah dipakai. Dengan `min-width`, tulis dari yang **terbesar** ke yang terkecil.
