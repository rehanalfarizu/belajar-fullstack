# Selector, Cascade, dan Box Model: Cara CSS Bekerja

> Waktu baca: 25 menit. Buka Chrome DevTools (`F12`) sambil membaca; tab **Elements**
> menunjukkan aturan CSS dan kotak box model setiap elemen.

## Kenapa ini penting

Banyak orang belajar CSS dengan mencoba-coba sampai tampilannya "kebetulan pas". Hasilnya:
menambah `!important` di mana-mana, ukuran meleset beberapa piksel tanpa tahu kenapa, dan
CSS yang tidak berani diubah. Tiga konsep di topik ini menjelaskan hampir semua "keanehan"
CSS:

1. **Selector**: elemen mana yang kena aturan.
2. **Cascade**: kalau dua aturan bertabrakan, mana yang menang.
3. **Box model**: berapa sebenarnya ukuran sebuah elemen.

## Bentuk satu aturan CSS

```css
.kartu {              /* selector: siapa yang diatur */
  color: #333;        /* properti: nilai; */
  padding: 16px;
}
```

Cara memasang CSS ke HTML:

```html
<link rel="stylesheet" href="style.css" />   <!-- file terpisah: pilihan utama -->
<style> p { color: gray; } </style>           <!-- di dalam head: untuk percobaan -->
<p style="color: red">...</p>                  <!-- langsung di elemen: hindari -->
```

File terpisah membuat satu file CSS bisa dipakai banyak halaman, dan HTML tetap bersih.

## Selector: memilih elemen

| Selector | Contoh | Memilih |
|---|---|---|
| Elemen | `p` | Semua `<p>` |
| Class | `.kartu` | Elemen dengan `class="kartu"` |
| Id | `#judul` | Elemen dengan `id="judul"` (seharusnya hanya satu) |
| Keturunan (spasi) | `nav a` | `<a>` di **mana saja** di dalam `<nav>` |
| Anak langsung (`>`) | `ul > li` | `<li>` yang **langsung** di bawah `<ul>` |
| Saudara berikutnya (`+`) | `h2 + p` | `<p>` yang **tepat** setelah `<h2>` |
| Atribut | `input[type="email"]` | Input bertipe email |
| Pseudo-class | `a:hover`, `li:first-child`, `li:nth-child(2n)` | Berdasarkan keadaan atau posisi |

Kebiasaan yang baik: **pakai class untuk hampir semua styling**. Id untuk JavaScript atau
tautan di dalam halaman. Selector elemen untuk gaya dasar (`body`, `a`, `h1`).

## Cascade: siapa yang menang

Kata *Cascading* di CSS artinya aturan "mengalir" dan bisa saling menimpa. Kalau dua aturan
mengatur properti yang sama pada elemen yang sama, pemenangnya ditentukan berurutan:

1. **Specificity** (kekhususan selector): yang lebih khusus menang.
2. Kalau specificity sama: **yang ditulis paling akhir** menang.

### Menghitung specificity

Hitung tiga angka: **(id, class/atribut/pseudo-class, elemen)**. Bandingkan dari kiri.

| Selector | Id | Class | Elemen | Skor |
|---|---|---|---|---|
| `p` | 0 | 0 | 1 | 0,0,1 |
| `.intro` | 0 | 1 | 0 | 0,1,0 |
| `article p.intro` | 0 | 1 | 2 | 0,1,2 |
| `#judul` | 1 | 0 | 0 | 1,0,0 |

```css
p { color: black; }
.intro { color: blue; }
article p.intro { color: green; }
#judul { color: red; }
```

- `<article><p class="intro">...</p></article>` → **hijau** (0,1,2 mengalahkan 0,1,0).
- `<article><p id="judul" class="intro">...</p></article>` → **merah** (satu id mengalahkan
  berapa pun class).

`style="..."` di HTML mengalahkan semua selector, dan `!important` mengalahkan hampir
segalanya. Keduanya membuat CSS sulit diubah nanti, jadi hindari. Kalau kamu sampai butuh
`!important`, biasanya selectornya yang perlu dibenahi.

### Pewarisan (inheritance)

Beberapa properti **turun** ke elemen di dalamnya, terutama yang berhubungan dengan teks:
`color`, `font-family`, `font-size`, `line-height`. Karena itu cukup menulis
`body { font-family: ... }` sekali. Properti tata letak seperti `padding`, `margin`, dan
`border` **tidak** diwariskan.

## Box model: setiap elemen adalah kotak

Setiap elemen terdiri dari empat lapis, dari dalam ke luar:

```text
┌──────────────── margin (jarak ke elemen lain, transparan) ────────────────┐
│  ┌──────────────── border (garis tepi) ────────────────┐                  │
│  │  ┌──────────── padding (ruang di dalam) ─────────┐  │                  │
│  │  │                 content                       │  │                  │
│  │  │           (teks, gambar: width/height)        │  │                  │
│  │  └───────────────────────────────────────────────┘  │                  │
│  └─────────────────────────────────────────────────────┘                  │
└───────────────────────────────────────────────────────────────────────────┘
```

Analogi: bingkai foto. Fotonya adalah *content*, kertas putih di sekeliling foto adalah
*padding*, kayu bingkainya *border*, dan jarak bingkai ke bingkai lain di dinding adalah
*margin*.

### Jebakan lebar: `box-sizing`

```css
.kartu {
  width: 300px;
  padding: 20px;
  border: 5px solid #ccc;
}
```

Berapa lebar kartu ini di layar?

- Dengan bawaan browser (`box-sizing: content-box`), `width` hanya untuk *content*:
  300 + 20 + 20 + 5 + 5 = **350px**.
- Dengan `box-sizing: border-box`, `width` sudah termasuk padding dan border: total
  **300px**, dan content menyusut menjadi 250px.

Hampir semua proyek modern memasang ini di baris pertama CSS supaya ukuran sesuai dugaan:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

### Margin yang "menyatu"

Margin **vertikal** dua elemen block yang berurutan tidak dijumlahkan; yang dipakai hanya
yang lebih besar. `h2 { margin-bottom: 20px }` diikuti `p { margin-top: 30px }` memberi
jarak **30px**, bukan 50px. Ini disebut *margin collapsing*. Margin horizontal tidak
menyatu.

## Satuan ukuran

| Satuan | Relatif terhadap | Cocok untuk |
|---|---|---|
| `px` | Tetap | Border, bayangan, detail kecil |
| `rem` | Ukuran huruf dasar halaman (biasanya 16px) | Ukuran huruf, padding, margin |
| `%` | Ukuran elemen induk | Lebar kolom |
| `vw`, `vh` | Lebar/tinggi layar | Bagian setinggi layar |

`rem` mengikuti pengaturan ukuran huruf di browser pengguna. Orang yang memperbesar huruf
karena penglihatannya kurang tetap bisa membaca halamanmu.

## Kesalahan umum

- **Menimpa dengan `!important`** alih-alih memahami kenapa aturan kalah.
- **Lupa `box-sizing: border-box`**, lalu dua kolom 50% tidak muat berdampingan karena
  ditambah padding.
- **Styling dengan id di mana-mana.** Specificity-nya terlalu tinggi, susah ditimpa.
- **Selector terlalu panjang** seperti `body main section div ul li a`. Rapuh: struktur HTML
  berubah sedikit, gaya hilang. Beri class saja.

## Ringkasan

- Selector memilih elemen. Utamakan class.
- Cascade: specificity lebih tinggi menang; kalau sama, yang terakhir menang.
- Specificity dihitung (id, class, elemen), dibandingkan dari kiri.
- Box model: content, padding, border, margin. Pakai `border-box`.
- Margin vertikal yang bertemu menyatu, yang terbesar yang dipakai.

## Lanjut

- Praktikum: [layout dasar](../../../materi-praktikum/02-latihan-css/soal/01-layout-dasar.md)
  dan [selector dan box model](../../../materi-praktikum/02-latihan-css/soal/02-selector-dan-box-model.md).
- Tutorial: [CSS styling dasar](../../../tutorial/03-css-styling-dasar.md).
- Topik berikutnya: [Flexbox](../02-flexbox/teori.md).
