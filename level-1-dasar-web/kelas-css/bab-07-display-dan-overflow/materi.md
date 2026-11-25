# Bab 7. Display dan Overflow

> Prasyarat: [Bab 6](../bab-06-box-model/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Di Kelas HTML bab 10 kamu belajar bahwa elemen ada yang block dan ada yang inline. Property `display`
yang menentukannya, dan kamu bisa mengubahnya.

## 7.1 `display`

Kode: `contoh/01-display.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Display</title>
  <style>
    span {
      width: 150px;
      padding: 8px;
      margin: 8px;
      background-color: #dbeafe;
      border: 1px solid #1d4ed8;
    }

    .inline { display: inline; }
    .inline-block { display: inline-block; }
    .block { display: block; }
  </style>
</head>
<body>
  <p>
    <span class="inline">inline</span>
    <span class="inline-block">inline-block</span>
    <span class="block">block</span>
    teks setelahnya
  </p>
</body>
</html>
```

### Penjelasan kode

Ketiga `span` diberi `width`, `padding`, dan `margin` yang sama. Bedanya hanya `display`.

| `display` | Baris baru? | `width`/`height` dipakai? | Padding/margin atas-bawah mendorong elemen lain? |
|---|---|---|---|
| `inline` | tidak | **tidak, diabaikan** | tidak (padding terlihat, tapi menimpa baris lain) |
| `inline-block` | tidak | ya | ya |
| `block` | ya | ya | ya |

### Hasilnya (dari percobaan)

- `inline`: lebarnya sebesar teksnya saja (sekitar 55 px termasuk padding), `width: 150px` diabaikan.
- `inline-block`: tetap di baris yang sama, tapi lebarnya 150 px (+ padding).
- `block`: pindah ke baris sendiri, lebar 150 px (+ padding). "teks setelahnya" turun ke baris berikutnya.

`inline-block` cocok untuk tombol atau label kecil yang harus berdampingan dengan teks tapi butuh ukuran
sendiri. Untuk menyusun banyak kotak berdampingan, pakai flexbox atau grid (bab 8–9).

## 7.2 Menyembunyikan elemen

Kode: `contoh/02-none-hidden.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>display none dan visibility hidden</title>
  <style>
    .kotak {
      padding: 8px;
      margin-bottom: 4px;
      background-color: #dcfce7;
    }

    .none { display: none; }
    .hidden { visibility: hidden; }
  </style>
</head>
<body>
  <div class="kotak">Satu</div>
  <div class="kotak none">Dua (display: none)</div>
  <div class="kotak">Tiga</div>
  <div class="kotak hidden">Empat (visibility: hidden)</div>
  <div class="kotak">Lima</div>
</body>
</html>
```

### Hasilnya (dari percobaan)

| Cara | Terlihat? | Ruangnya? | Dibaca pembaca layar? |
|---|---|---|---|
| `display: none` | tidak | **hilang**, "Tiga" naik menempati tempatnya | tidak |
| `visibility: hidden` | tidak | **tetap ada**, ada celah kosong antara "Tiga" dan "Lima" | tidak |

Untuk menyembunyikan teks **hanya dari mata** tapi tetap dibacakan pembaca layar (misalnya label untuk
tombol ikon), ada pola khusus bernama *visually hidden*. Cari "visually hidden CSS" di MDN atau
web.dev saat membutuhkannya.

## 7.3 `overflow`: isi lebih besar dari kotaknya

Kode: `contoh/03-overflow.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Overflow</title>
  <style>
    .kotak {
      width: 200px;
      height: 60px;
      border: 1px solid #64748b;
      margin-bottom: 48px;
    }

    .visible { overflow: visible; } /* bawaan */
    .hidden { overflow: hidden; }
    .auto { overflow: auto; }
  </style>
</head>
<body>
  <div class="kotak visible">visible: teks yang terlalu panjang untuk kotak kecil ini akan keluar melewati batas bawahnya dan menimpa elemen di bawahnya.</div>
  <div class="kotak hidden">hidden: teks yang terlalu panjang untuk kotak kecil ini akan dipotong dan bagian yang lewat tidak terlihat sama sekali.</div>
  <div class="kotak auto">auto: teks yang terlalu panjang untuk kotak kecil ini membuat kotak punya scroll sendiri hanya kalau memang perlu.</div>
</body>
</html>
```

| Nilai | Hasil (dari percobaan) |
|---|---|
| `visible` (bawaan) | Teks keluar melewati batas kotak dan menimpa yang di bawahnya |
| `hidden` | Teks yang lewat dipotong, tidak bisa dilihat |
| `auto` | Muncul scroll di dalam kotak, hanya kalau perlu |
| `scroll` | Scroll selalu tampil, perlu atau tidak |

Penyebab paling umum halaman bisa digeser menyamping di HP adalah satu elemen yang terlalu lebar. Cara
mencarinya: DevTools → mode perangkat → geser halaman, lalu Inspect elemen yang melewati tepi kanan.
**Jangan** menutupinya dengan `body { overflow-x: hidden; }`: masalahnya tersembunyi, bukan selesai.

## Kesalahan umum

- Memberi `width` atau `margin-top` pada `span`/`a` dan heran tidak berpengaruh. Ubah `display`-nya.
- Memakai `display: none` untuk teks yang seharusnya dibaca pembaca layar.
- Memberi `height` tetap pada kotak berisi teks. Teks lebih panjang dari perkiraan akan meluber. Biarkan
  tinggi mengikuti isi, atau pakai `min-height`.
- `overflow: hidden` untuk menutupi elemen yang kebesaran.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-display.html`. Sebelum dibuka, tebak lebar terlihat ketiga `span`.

**Selesai kalau:**
- [ ] Tebakan dibuktikan dengan DevTools.

### Level 1: Menu tautan

File: [`latihan/01-menu.html`](latihan/01-menu.html)

Buat lima tautan menu (`a`) di dalam `nav`. Ubah tautan menjadi `inline-block` dengan padding 8px 16px, latar biru tua, tulisan putih, dan jarak antar tautan 4px.

**Selesai kalau:**
- [ ] Tautan berdampingan, masing-masing punya kotak berlatar sendiri.
- [ ] Area yang bisa diklik mencakup padding, bukan hanya teksnya.

### Level 2: Kotak komentar dengan scroll

File: [`latihan/02-komentar.html`](latihan/02-komentar.html)

Buat kotak berisi sepuluh komentar (paragraf). Tinggi maksimal kotak 240px (`max-height`), dan kalau komentarnya lebih banyak, kotak punya scroll sendiri. Halaman di luar kotak tidak ikut bergulir.

**Selesai kalau:**
- [ ] Kotak setinggi 240px dengan scroll di dalam.
- [ ] Kalau komentar dikurangi menjadi dua, kotak menyusut dan scroll hilang.

### Level 3: Cari penyebab scroll menyamping

File: [`latihan/03-scroll-samping.html`](latihan/03-scroll-samping.html)

Buka file ini di mode perangkat DevTools (lebar 375). Halaman bisa digeser menyamping. Ada **tiga** penyebab. Temukan semuanya tanpa `overflow-x: hidden`, perbaiki, dan catat di `jawaban.md`.

**Selesai kalau:**
- [ ] Di lebar 375, halaman tidak bisa digeser menyamping.
- [ ] Tiga penyebab tercatat.

## Ringkasan

- `inline` mengabaikan `width`/`height`, `inline-block` berdampingan tapi punya ukuran, `block` baris
  sendiri.
- `display: none` menghapus dari tampilan dan ruang, `visibility: hidden` menyisakan ruang.
- `overflow` mengatur isi yang lebih besar dari kotak. Jangan pakai untuk menutupi masalah.

Berikutnya: [Bab 8. Flexbox](../bab-08-flexbox/materi.md)
