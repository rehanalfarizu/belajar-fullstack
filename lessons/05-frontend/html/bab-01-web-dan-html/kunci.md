# Kunci Bab 1. Web dan HTML

[Kembali ke materi](materi.md)

## Level 1

```html
<a href="https://amikom.ac.id" title="Situs kampus">Universitas Amikom</a>
```

| Bagian | Jawaban |
|---|---|
| Tag pembuka | `<a href="https://amikom.ac.id" title="Situs kampus">` |
| Tag penutup | `</a>` |
| Isi | `Universitas Amikom` |
| Nama atribut | `href` dan `title` |
| Nilai atribut | `https://amikom.ac.id` dan `Situs kampus` |

Void element: `br`, `img`, `hr`, `input`, `meta`, `link` (dua saja sudah cukup).

## Level 2

Jawaban berbeda untuk setiap website. Contoh **bentuk** jawaban (alamatnya fiktif):

```html
<a href="https://kampus.ac.id/berita">Berita</a>
<img src="/images/logo.png" alt="Logo kampus">
<title>Nama Kampus</title>
```

- `href`: alamat tujuan tautan.
- `src`: lokasi file gambar. `alt`: teks pengganti gambar.
- Kalau `img` tidak punya `alt`, catat itu. Kamu baru saja menemukan masalah aksesibilitas di website
  sungguhan (bab 14).

## Level 3

Kode salah:

```html
<P>Selamat datang di <strong>perpustakaan</P></strong>
<a>Katalog buku</a href="katalog.html">
<img src=foto saya.jpg>
```

| No. | Kesalahan | Perbaikan |
|---|---|---|
| 1 | Urutan penutup terbalik: `</P></strong>` | Tutup yang terakhir dibuka lebih dulu: `</strong></p>` |
| 2 | Atribut ditulis di tag penutup `</a href="...">` | Atribut pindah ke tag pembuka |
| 3 | Nilai atribut berisi spasi tanpa tanda kutip: `src=foto saya.jpg`. Browser membaca `src="foto"` dan menganggap `saya.jpg` atribut lain. | Pakai tanda kutip, dan hindari spasi di nama file: `src="foto-saya.jpg"` |
| 4 | `img` tanpa `alt` | Tambah `alt` |
| + | `<P>` huruf besar | Tidak salah, tapi kebiasaannya huruf kecil |

```html
<p>Selamat datang di <strong>perpustakaan</strong></p>
<a href="katalog.html">Katalog buku</a>
<img src="foto-saya.jpg" alt="Foto saya di depan perpustakaan">
```
