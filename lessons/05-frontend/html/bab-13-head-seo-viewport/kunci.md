# Kunci Bab 13. Head, SEO, dan Viewport

[Kembali ke materi](materi.md)

## Level 1

Jawaban berbeda untuk setiap website. Bentuk tabel jurnal:

| Website | `title` | `description` | `og:image` | `viewport` |
|---|---|---|---|---|
| Kampus | ada | ada / tidak | ada / tidak | ada |
| Toko online | ... | ... | ... | ... |
| Portal berita | ... | ... | ... | ... |

Portal berita dan toko online hampir selalu punya Open Graph lengkap, karena tautannya sering dibagikan.
Website lama atau buatan sendiri sering tidak punya `description` dan `og:image`.

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Belajar HTML dari Nol | Blog Rehan</title>
  <meta name="description"
    content="Catatan dua minggu belajar HTML dari nol: tag, tabel, form, dan semantik, lengkap dengan kesalahan yang saya buat dan cara memperbaikinya.">
  <meta property="og:title" content="Belajar HTML dari Nol">
  <meta property="og:description" content="Catatan dua minggu belajar HTML dari nol, lengkap dengan kesalahannya.">
  <meta property="og:image" content="https://rehan.github.io/blog/gambar/pratinjau.png">
  <link rel="icon" href="gambar/ikon.png" type="image/png">
</head>
<body>
  <main>
    <h1>Belajar HTML dari Nol</h1>
    <p>Isi artikel.</p>
  </main>
</body>
</html>
```

Untuk menghitung karakter `description`, tempel teksnya ke Console DevTools:
`"teks kamu".length`. Alamat `og:image` di atas fiktif, ganti dengan alamat gambar setelah websitemu
online.

## Level 3

### 1. `innerWidth` di HP

Hasil percobaan pada emulasi iPhone 13:

| File | `innerWidth` |
|---|---|
| Tanpa viewport | 980 |
| Dengan viewport | 390 |

Perangkat lain memberi angka "dengan viewport" yang berbeda (lebar layar perangkat itu), tapi "tanpa
viewport" tetap 980.

### 2. Tablet

Hasil percobaan pada emulasi iPad Mini: tanpa viewport tetap **980**, dengan viewport **768**.

Tanpa meta viewport, browser seluler memakai lebar bawaan 980 piksel, apa pun perangkatnya, karena
menganggap halaman dibuat untuk layar desktop. Lebar perangkat baru dipakai kalau halaman memintanya
dengan `width=device-width`.

### 3. Tanpa `meta description`

Google membuat cuplikan sendiri dari isi halaman, biasanya potongan teks yang paling cocok dengan kata
yang dicari. Hasilnya bisa bagus, bisa juga potongan kalimat yang tidak menarik (misalnya teks menu).
Bahkan dengan `description`, Google boleh memilih teks lain kalau dianggap lebih cocok. Sumber: panduan
Google Search Central tentang cuplikan (*snippet*), cari "Google Search Central control snippets".
