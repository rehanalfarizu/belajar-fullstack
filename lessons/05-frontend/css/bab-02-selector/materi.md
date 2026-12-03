# Bab 2. Selector

> Prasyarat: [Bab 1](../bab-01-css-pertama/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Selector menjawab satu pertanyaan: **elemen mana yang diatur?** Menulis selector yang tepat adalah separuh
pekerjaan CSS.

## 2.1 Selector dasar

Kode: `contoh/01-selector-dasar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Selector Dasar</title>
  <style>
    /* 1. selector elemen: semua p */
    p {
      color: #334155;
    }

    /* 2. selector class: semua elemen dengan class="catatan" */
    .catatan {
      font-style: italic;
    }

    /* 3. selector id: satu elemen dengan id="judul-utama" */
    #judul-utama {
      color: #1d4ed8;
    }

    /* 4. dua class sekaligus: elemen yang punya class habis DAN penting */
    .habis.penting {
      font-weight: bold;
    }

    /* 5. grup: aturan yang sama untuk beberapa selector */
    .habis,
    .catatan {
      color: #b91c1c;
    }
  </style>
</head>
<body>
  <h1 id="judul-utama">Katalog Buku</h1>
  <p>Semua buku bisa dipinjam tujuh hari.</p>
  <p class="catatan">Buku referensi hanya dibaca di tempat.</p>
  <ul>
    <li class="habis">Laskar Pelangi</li>
    <li>Bumi Manusia</li>
    <li class="habis penting">Negeri 5 Menara</li>
  </ul>
</body>
</html>
```

### Penjelasan kode

| Selector | Memilih | Di contoh |
|---|---|---|
| `p` | Semua elemen `p` | Kedua paragraf |
| `.catatan` | Semua elemen dengan `class="catatan"` (titik = class) | Paragraf kedua |
| `#judul-utama` | Satu elemen dengan `id="judul-utama"` (pagar = id) | `h1` |
| `.habis.penting` | Elemen yang punya **kedua** class (ditulis menempel, tanpa spasi) | "Negeri 5 Menara" |
| `.habis, .catatan` | Elemen yang cocok dengan **salah satu** (koma = grup) | Dua buku habis dan paragraf catatan |

### Hasilnya (dari percobaan)

- Judul biru. Paragraf pertama abu-abu gelap.
- Paragraf catatan miring **dan** merah: dua aturan berlaku sekaligus.
- "Laskar Pelangi" merah, "Negeri 5 Menara" merah dan tebal, "Bumi Manusia" tidak berubah.

Untuk gaya, **utamakan class**. Id hanya boleh satu per halaman dan terlalu "kuat" (bab 3), sehingga sulit
ditimpa.

## 2.2 Kombinator: memilih berdasarkan posisi

Kode: `contoh/02-kombinator.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kombinator</title>
  <style>
    /* keturunan (spasi): semua p di dalam article, sedalam apa pun */
    article p {
      color: #1d4ed8;
    }

    /* anak langsung (>): hanya p yang induknya persis article */
    article > p {
      font-weight: bold;
    }

    /* saudara tepat sesudahnya (+): p pertama yang langsung setelah h2 */
    h2 + p {
      font-size: 20px;
    }
  </style>
</head>
<body>
  <article>
    <h2>Laskar Pelangi</h2>
    <p>Paragraf langsung di dalam article.</p>
    <div>
      <p>Paragraf di dalam div di dalam article.</p>
    </div>
    <p>Paragraf kedua langsung di dalam article.</p>
  </article>
  <p>Paragraf di luar article.</p>
</body>
</html>
```

### Penjelasan kode

| Selector | Nama | Memilih |
|---|---|---|
| `article p` | Keturunan (spasi) | Semua `p` di dalam `article`, **sedalam apa pun** |
| `article > p` | Anak langsung | Hanya `p` yang induk langsungnya `article` |
| `h2 + p` | Saudara tepat sesudahnya | `p` yang **langsung** mengikuti `h2` |
| `h2 ~ p` | Saudara sesudahnya | Semua `p` setelah `h2` dengan induk yang sama (tidak ada di contoh, coba sendiri) |

### Hasilnya (dari percobaan)

| Paragraf | Biru (`article p`) | Tebal (`article > p`) | 20 px (`h2 + p`) |
|---|---|---|---|
| Langsung di dalam article | ya | ya | ya |
| Di dalam div di dalam article | ya | **tidak** | tidak |
| Kedua langsung di dalam article | ya | ya | tidak |
| Di luar article | tidak | tidak | tidak |

Baca selector **dari kanan ke kiri**: `article > p` artinya "cari `p`, lalu pastikan induknya `article`".

## 2.3 Selector atribut

Kode: `contoh/03-atribut.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Selector Atribut</title>
  <style>
    /* elemen yang atributnya bernilai tertentu */
    input[type="email"] {
      border: 2px solid #1d4ed8;
    }

    /* href diawali "https": tautan ke website lain */
    a[href^="https"] {
      color: #b91c1c;
    }
  </style>
</head>
<body>
  <form action="#" method="post">
    <label for="nama">Nama</label>
    <input type="text" id="nama" name="nama">
    <label for="email">Email</label>
    <input type="email" id="email" name="email">
    <button type="submit">Kirim</button>
  </form>
  <p>
    <a href="https://developer.mozilla.org">MDN (website lain)</a>
    <a href="katalog.html">Katalog (halaman sendiri)</a>
  </p>
</body>
</html>
```

| Selector | Memilih |
|---|---|
| `input[type="email"]` | `input` yang atribut `type`-nya persis `email` |
| `a[href^="https"]` | `a` yang `href`-nya **diawali** `https` (`^=`) |
| `a[href$=".pdf"]` | `href` yang **diakhiri** `.pdf` (`$=`) |

### Hasilnya

Kotak email bergaris biru tebal, kotak nama tidak. Tautan MDN merah, tautan katalog tidak.

## Kesalahan umum

- Lupa titik pada class (`catatan { }` mencari elemen `<catatan>`, yang tidak ada).
- Spasi yang tidak disengaja: `.habis .penting` (keturunan) berbeda dengan `.habis.penting` (dua class).
- Menulis selector terlalu panjang (`body div article section p span`). Rapuh: kalau HTML sedikit
  berubah, aturan tidak berlaku lagi. Beri class saja.
- Memakai id untuk gaya.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/02-kombinator.html` tanpa salin-tempel. Sebelum membuka di browser, tebak paragraf mana yang biru, tebal, dan 20 piksel, lalu buktikan.

**Selesai kalau:**
- [ ] Tebakanmu cocok dengan tabel di materi 2.2.

### Level 1: Pilih dengan tepat

File: [`latihan/01-pilih.html`](latihan/01-pilih.html)

HTML di file ini sudah lengkap. Tulis CSS di `<style>` **tanpa mengubah HTML** supaya: semua `h2` hijau; paragraf dengan class `intro` 20 piksel; elemen dengan id `promo` berlatar kuning (`background-color`); semua `li` dengan class `baru` tebal.

**Selesai kalau:**
- [ ] Keempat aturan bekerja.
- [ ] HTML tidak diubah sama sekali.

### Level 2: Kombinator

File: [`latihan/02-kombinator.html`](latihan/02-kombinator.html)

Tanpa menambah class atau id, buat: (a) semua tautan di dalam `nav` putih di atas latar biru tua `nav`; (b) hanya `li` anak langsung dari `ul.menu` yang miring, bukan `li` di submenu; (c) paragraf yang tepat setelah `h2` berukuran 18 piksel.

**Selesai kalau:**
- [ ] Ketiga aturan hanya mengenai elemen yang dimaksud.
- [ ] Tidak ada class/id baru.

### Level 3: Selector atribut untuk form dan tautan

File: [`latihan/03-atribut.html`](latihan/03-atribut.html)

Tanpa class/id: (a) semua input `type="email"` dan `type="password"` bergaris biru; (b) input yang punya atribut `required` (cukup `[required]`) bergaris kiri merah tebal; (c) tautan yang `href`-nya diakhiri `.pdf` diberi tulisan " (PDF)" setelahnya. Untuk (c) cari sendiri `::after` dan `content` di MDN.

**Selesai kalau:**
- [ ] Ketiga aturan bekerja.
- [ ] Kamu bisa menjelaskan `^=`, `$=`, dan `[required]`.

## Ringkasan

- `elemen`, `.class`, `#id`, `.a.b` (dua class), `a, b` (grup).
- Kombinator: spasi (keturunan), `>` (anak langsung), `+` (tepat sesudah), `~` (sesudah).
- `[atribut="nilai"]`, `^=` diawali, `$=` diakhiri.
- Untuk gaya, utamakan class.

Berikutnya: [Bab 3. Cascade, spesifisitas, dan pewarisan](../bab-03-cascade-spesifisitas-pewarisan/materi.md)
