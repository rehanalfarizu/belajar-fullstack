# Bab 1. CSS Pertama

> Prasyarat: [Kelas HTML](../../kelas-html/README.md) selesai. Kode contoh di folder [`contoh/`](contoh/),
> file latihan di [`latihan/`](latihan/).

HTML mengatur **isi dan struktur**: ini judul, ini paragraf. **CSS** (*Cascading Style Sheets*) mengatur
**tampilan**: warna, ukuran, jarak, posisi. Dengan HTML yang sama, CSS yang berbeda bisa menghasilkan
tampilan yang sama sekali berbeda.

## 1.1 Bentuk satu aturan CSS

```css
h1 {
  color: darkblue;
  font-size: 40px;
}
```

| Bagian | Nama | Arti |
|---|---|---|
| `h1` | **Selector** | Elemen mana yang diatur. Di sini: semua `h1`. |
| `{ ... }` | Blok deklarasi | Daftar pengaturan untuk elemen tadi. |
| `color` | **Property** | Apa yang diatur. |
| `darkblue` | **Value** | Nilainya. |
| `color: darkblue;` | Deklarasi | Satu pasang property dan value, **diakhiri titik koma**. |
| Seluruhnya | **Rule** (aturan) | Selector + blok deklarasi. |

Bacanya: "untuk semua `h1`, warnanya biru tua dan ukuran hurufnya 40 piksel."

## 1.2 Tiga cara memasang CSS

### Cara 1: inline (atribut `style`)

Kode: `contoh/01-inline.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Inline</title>
</head>
<body>
  <h1 style="color: darkblue; font-size: 40px;">Perpustakaan Kampus</h1>
  <p style="color: gray;">Buka setiap hari kerja.</p>
</body>
</html>
```

CSS ditulis langsung di atribut `style` elemen. Isinya deklarasi saja, tanpa selector dan tanpa kurung
kurawal, karena elemennya sudah jelas. Hanya berlaku untuk **satu elemen itu**.

### Cara 2: internal (elemen `<style>`)

Kode: `contoh/02-internal.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Internal</title>
  <style>
    h1 {
      color: darkblue;
      font-size: 40px;
    }

    p {
      color: gray;
    }
  </style>
</head>
<body>
  <h1>Perpustakaan Kampus</h1>
  <p>Buka setiap hari kerja.</p>
  <p>Pinjam maksimal tiga buku.</p>
</body>
</html>
```

CSS ditulis di dalam `<style>` di `head`. Berlaku untuk **seluruh halaman itu**: kedua paragraf menjadi
abu-abu, walaupun aturannya ditulis satu kali.

### Cara 3: eksternal (file `.css` terpisah)

Kode: `contoh/03-eksternal.html` dan `contoh/gaya.css`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Eksternal</title>
  <link rel="stylesheet" href="gaya.css">
</head>
<body>
  <h1>Perpustakaan Kampus</h1>
  <p>Buka setiap hari kerja.</p>
  <p>Pinjam maksimal tiga buku.</p>
</body>
</html>
```

```css
/* gaya.css: satu file CSS bisa dipakai banyak halaman */
h1 {
  color: darkblue;
  font-size: 40px;
}

p {
  color: gray;
}
```

| Kode | Arti |
|---|---|
| `<link rel="stylesheet" href="gaya.css">` | Di `head`: "ambil aturan tampilan dari file `gaya.css`". `href` mengikuti aturan path yang sama dengan tautan di Kelas HTML bab 6. |
| `/* ... */` | Komentar CSS. Berbeda dengan komentar HTML `<!-- -->`. |

### Hasilnya

Ketiga halaman tampil **sama persis**: judul biru tua 40 piksel, paragraf abu-abu. Yang berbeda hanya
di mana CSS-nya ditulis.

### Mana yang dipakai?

| Cara | Kapan |
|---|---|
| Eksternal | **Hampir selalu.** Satu file CSS untuk semua halaman: ganti satu baris, semua halaman ikut berubah. |
| Internal | Halaman tunggal, percobaan, atau contoh di kelas ini (supaya satu file sudah lengkap). |
| Inline | Hindari. Sulit dirawat dan mengalahkan aturan lain (bab 3). |

## 1.3 Melihat CSS di DevTools

Klik kanan judul → **Inspect**. Di panel kanan (**Styles**) terlihat aturan yang berlaku untuk elemen itu,
dari file mana, dan di baris berapa. Klik nilai `darkblue`, ketik `red`, tekan Enter: tampilan langsung
berubah. Perubahan di DevTools **tidak tersimpan** ke file, jadi ini tempat yang aman untuk mencoba.

## Kesalahan umum

- Lupa titik koma, sehingga deklarasi setelahnya ikut rusak.
- Lupa kurung kurawal penutup `}`, sehingga semua aturan di bawahnya tidak jalan.
- Salah ketik nama property (`colour`, `font-color`). CSS tidak memberi pesan error: aturannya diam-diam
  diabaikan. DevTools menandai property yang tidak dikenal dengan garis coret dan ikon peringatan.
- Path `href` di `<link>` salah, sehingga tidak ada CSS sama sekali.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/03-eksternal.html` dan `contoh/gaya.css` tanpa copy-paste. File CSS-nya buat sendiri di folder `latihan/` dengan nama `pemanasan.css`, lalu hubungkan dengan `<link>`.

**Selesai kalau:**
- [ ] Tampilan sama dengan contoh.
- [ ] Kalau `href` sengaja disalahkan, semua gaya hilang (coba, lalu kembalikan).

### Level 1: Tiga cara, satu tampilan

File: [`latihan/01-tiga-cara.html`](latihan/01-tiga-cara.html)

Buat halaman berisi judul "Profil Saya" dan dua paragraf. Buat judul berwarna `teal` dan berukuran 36 piksel dengan **inline**. Lalu hapus atribut `style`, dan capai tampilan yang sama dengan **internal**.

**Selesai kalau:**
- [ ] Tampilan inline dan internal sama.
- [ ] Tidak ada atribut `style` di versi akhir.

### Level 2: Satu file CSS untuk dua halaman

File: [`latihan/02-beranda.html`](latihan/02-beranda.html), [`latihan/02-kontak.html`](latihan/02-kontak.html), [`latihan/02-situs.css`](latihan/02-situs.css)

Buat `02-beranda.html` dan `02-kontak.html` yang saling bertautan, dan keduanya memakai `02-situs.css`. Atur warna `h1`, warna paragraf, dan warna latar `body` (`background-color`) di file CSS itu.

**Selesai kalau:**
- [ ] Kedua halaman tampil dengan gaya yang sama.
- [ ] Mengubah satu warna di `02-situs.css` mengubah kedua halaman sekaligus.

### Level 3: Temukan kenapa CSS tidak jalan

File: [`latihan/03-perbaiki.html`](latihan/03-perbaiki.html)

CSS di file ini sudah ditulis, tapi **hanya sebagian** yang bekerja. Ada empat kesalahan. Temukan dengan DevTools → Styles (perhatikan property yang dicoret), perbaiki, lalu tulis penyebab setiap kesalahan di `latihan/jawaban.md`.

**Selesai kalau:**
- [ ] Judul biru, paragraf abu-abu 18 piksel, dan latar halaman krem semuanya tampil.
- [ ] Empat kesalahan dicatat di `jawaban.md`.

## Ringkasan

- Rule = selector + `{ property: value; }`.
- CSS bisa inline, internal, atau eksternal. Untuk proyek, pakai file eksternal.
- DevTools → Styles untuk melihat dan mencoba CSS tanpa mengubah file.

Berikutnya: [Bab 2. Selector](../bab-02-selector/materi.md)
