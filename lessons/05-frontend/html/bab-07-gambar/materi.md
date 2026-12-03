# Bab 7. Gambar

> Prasyarat: [Bab 6](../bab-06-tautan/materi.md) (relative URL dipakai lagi di sini). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 7.1 Elemen `img`

Kode: `contoh/01-img.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gambar</title>
</head>
<body>
  <h1>Gedung Perpustakaan</h1>

  <!-- src = lokasi file, alt = teks pengganti, width/height = ukuran asli -->
  <img src="gambar/gedung-besar.svg" alt="Gedung perpustakaan berwarna biru" width="800" height="400">

  <!-- Gambar yang salah alamat: alt ditampilkan sebagai gantinya -->
  <img src="gambar/tidak-ada.png" alt="Foto ruang baca (gagal dimuat)" width="300" height="200">

  <!-- Gambar di bagian bawah halaman: baru diunduh saat hampir terlihat -->
  <img src="gambar/gedung-kecil.svg" alt="Gedung perpustakaan berwarna hijau" width="400" height="400" loading="lazy">
</body>
</html>
```

### Penjelasan kode

`img` adalah void element: tidak punya isi dan tidak punya tag penutup.

| Atribut | Wajib? | Arti |
|---|---|---|
| `src` | Ya | Lokasi file gambar. Aturannya sama dengan `href` di bab 6: `gambar/gedung-besar.svg` berarti masuk ke folder `gambar`. |
| `alt` | Ya | Teks pengganti. Dibacakan pembaca layar, ditampilkan kalau gambar gagal dimuat, dan dibaca mesin pencari. |
| `width`, `height` | Sangat disarankan | Ukuran asli gambar dalam piksel, **tanpa** `px`. Browser menyiapkan ruang sebelum gambar selesai diunduh, sehingga halaman tidak "meloncat". |
| `loading="lazy"` | Tidak | Gambar baru diunduh saat hampir terlihat. Cocok untuk gambar di bagian bawah halaman, jangan untuk gambar paling atas. |

### Menulis `alt` yang baik

| Situasi | `alt` |
|---|---|
| Gambar berisi informasi | Jelaskan isinya: `alt="Grafik peminjaman naik dari 200 menjadi 350 buku"` |
| Gambar hanya hiasan | Kosongkan: `alt=""` (atributnya tetap ditulis) |
| Gambar di dalam tautan | Jelaskan tujuan tautan: `alt="Beranda"` |

Jangan menulis "gambar dari..." atau "foto...". Pembaca layar sudah mengumumkan bahwa itu gambar.

### Hasilnya (dari percobaan)

- Gambar pertama tampil dengan lebar 800 piksel.
- Gambar kedua alamatnya salah (`tidak-ada.png`). Browser gagal memuatnya (lebar alaminya 0), dan yang
  tampil adalah ikon gambar rusak beserta teks alt "Foto ruang baca (gagal dimuat)".
- Gambar ketiga tampil 400 piksel, diunduh saat digulir mendekatinya.

### Format gambar

| Format | Cocok untuk |
|---|---|
| JPG | Foto |
| PNG | Gambar dengan latar transparan, screenshot |
| WebP / AVIF | Foto dan gambar umum dengan ukuran file lebih kecil (format modern) |
| SVG | Logo, ikon, ilustrasi garis. Berupa kode, tetap tajam di ukuran berapa pun. Gambar contoh di bab ini SVG. |
| GIF | Animasi sederhana |

## 7.2 Ukuran gambar

Kode: `contoh/02-ukuran-gambar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ukuran Gambar</title>
</head>
<body>
  <h2>Ukuran asli 800 × 400</h2>
  <img src="gambar/gedung-besar.svg" alt="Gedung" width="800" height="400">

  <h2>Lebar 300px, tinggi menyesuaikan</h2>
  <img src="gambar/gedung-besar.svg" alt="Gedung" width="800" height="400" style="width: 300px; height: auto;">

  <h2>Lebar 50% dari wadahnya</h2>
  <img src="gambar/gedung-besar.svg" alt="Gedung" width="800" height="400" style="width: 50%; height: auto;">
</body>
</html>
```

### Penjelasan kode

- `width="800" height="400"` tetap ditulis di ketiga gambar sebagai **ukuran asli**.
- Ukuran **tampil** diatur dengan atribut `style` (CSS kecil di dalam elemen, dibahas di bab 10):
  - `width: 300px; height: auto;`: lebar 300 piksel, tinggi menyesuaikan agar proporsinya tidak gepeng.
  - `width: 50%;`: setengah lebar wadahnya.

### Hasilnya (dari percobaan, jendela 1000 piksel)

| Gambar | Ukuran tampil |
|---|---|
| Pertama | 800 × 400 |
| Kedua | 300 × 150 |
| Ketiga | 492 × 246 (50% dari lebar `body`, yang sedikit lebih kecil dari jendela karena ada margin) |

Ubah lebar jendela: gambar ketiga ikut mengecil dan membesar, dua lainnya tetap.

Kalau hanya `width` diubah lewat atribut tanpa `height: auto`, gambar bisa gepeng. Jangan pernah
mengubah perbandingan lebar dan tinggi asli.

## 7.3 Gambar dengan keterangan: `figure`

Kode: `contoh/03-figure.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Figure</title>
</head>
<body>
  <figure>
    <img src="gambar/gedung-besar.svg" alt="Gedung perpustakaan tampak depan" width="800" height="400" style="width: 400px; height: auto;">
    <figcaption>Gambar 1. Gedung perpustakaan setelah renovasi 2026.</figcaption>
  </figure>
</body>
</html>
```

### Penjelasan kode

- `<figure>`: pembungkus untuk konten mandiri seperti gambar, diagram, atau potongan kode, yang
  dirujuk dari teks utama.
- `<figcaption>`: keterangan, seperti "Gambar 1. ..." di bawah gambar skripsi.

`alt` dan `figcaption` berbeda: `alt` **menggantikan** gambar untuk yang tidak bisa melihatnya,
`figcaption` **menambahkan** keterangan untuk semua pembaca.

## 7.4 Gambar berbeda untuk layar berbeda: `picture`

Kode: `contoh/04-picture.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Picture</title>
</head>
<body>
  <h1>Ubah lebar jendela browser</h1>
  <picture>
    <!-- layar minimal 700px: pakai gambar besar -->
    <source media="(min-width: 700px)" srcset="gambar/gedung-besar.svg">
    <!-- selain itu: img sebagai pilihan bawaan -->
    <img src="gambar/gedung-kecil.svg" alt="Gedung perpustakaan" width="400" height="400" style="max-width: 100%; height: auto;">
  </picture>
</body>
</html>
```

### Penjelasan kode

- `<picture>`: pembungkus beberapa pilihan gambar.
- `<source media="(min-width: 700px)" srcset="...">`: "kalau lebar layar minimal 700 piksel, pakai
  gambar ini". `media` berisi kondisi, `srcset` berisi file.
- `<img>` di akhir: **wajib**, sebagai pilihan bawaan kalau tidak ada `source` yang cocok. `alt`
  ditulis di sini.

### Hasilnya (dari percobaan)

| Lebar jendela | Gambar yang dipakai |
|---|---|
| 500 piksel | `gedung-kecil.svg` (persegi) |
| 900 piksel | `gedung-besar.svg` (lebar) |

Pemakaian nyata: foto lebar untuk laptop, foto dipotong persegi untuk HP.

## 7.5 Favicon

Kode: `contoh/05-favicon.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Perpustakaan Kampus</title>
  <link rel="icon" href="gambar/favicon.svg" type="image/svg+xml">
</head>
<body>
  <h1>Lihat ikon kecil di tab browser</h1>
</body>
</html>
```

### Penjelasan kode

`<link rel="icon" href="..." type="...">` ditaruh di `head`. `rel="icon"` menandakan bahwa file ini
adalah ikon halaman. Ikon tampil di tab browser dan bookmark.

Kalau ikon tidak langsung berubah setelah diganti, browser mungkin masih memakai versi lama yang
disimpan. Muat ulang paksa dengan `Ctrl+Shift+R` (Mac: `Cmd+Shift+R`).

## Kesalahan umum

- Lupa `alt`, atau `alt="gambar"`.
- Nama file dengan spasi atau huruf besar (`Foto Saya.JPG`), lalu salah ketik di `src`.
- Memakai path komputer sendiri (`C:\...`) di `src`.
- Memasang foto 5 MB dari kamera langsung tanpa diperkecil.
- Membuat gambar gepeng dengan mengubah lebar saja.
- Memakai gambar dari internet tanpa izin. Pakai foto sendiri atau situs gambar bebas pakai.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/01-img.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Profil bergambar

File: [`latihan/01-profil.html`](latihan/01-profil.html)

Taruh minimal tiga foto milikmu di folder `gambar/` (perkecil dulu, lebar maksimal sekitar 1200 piksel). Tampilkan satu foto lengkap dengan `alt`, `width`, dan `height` sesuai ukuran asli file.

**Selesai kalau:**
- [ ] Foto tampil, `alt` menjelaskan isi foto.
- [ ] Kalau `src` sengaja disalahkan, teks alt muncul.

### Level 2: Galeri

File: [`latihan/02-galeri.html`](latihan/02-galeri.html)

Tiga foto, masing-masing di dalam `figure` dengan `figcaption`, tampil selebar 300 piksel tanpa gepeng. Foto ketiga memakai `loading="lazy"`. Tambahkan favicon.

**Selesai kalau:**
- [ ] Semua foto lebar 300 piksel dan proporsinya benar.
- [ ] Ada favicon di tab.
- [ ] Validator bersih.

### Level 3: Gambar responsif

File: [`latihan/03-banner.html`](latihan/03-banner.html)

`picture` dengan tiga pilihan: lebar layar minimal 1000 piksel → foto lebar; minimal 600 → foto sedang; selain itu → foto persegi. Ubah lebar jendela untuk membuktikan, lalu catat di `jawaban.md` lebar berapa gambar berganti dan kenapa urutan `source` penting.

**Selesai kalau:**
- [ ] Gambar berganti di lebar yang benar.

## Ringkasan

- `img` wajib punya `src` dan `alt`, sebaiknya juga `width` dan `height` ukuran asli.
- `alt=""` untuk hiasan. `loading="lazy"` untuk gambar di bawah.
- Ukuran tampil diatur dengan CSS, tinggi `auto` agar tidak gepeng.
- `figure` + `figcaption` untuk keterangan, `picture` + `source` untuk gambar berbeda per layar.
- Favicon: `<link rel="icon">` di `head`.

Berikutnya: [Bab 8. Video, audio, dan iframe](../bab-08-video-audio-iframe/materi.md)
