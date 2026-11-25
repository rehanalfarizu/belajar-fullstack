# Soal Teori: Selector, Cascade, dan Box Model

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Selector mana yang cocok?

```html
<nav class="menu">
  <ul>
    <li><a href="/">Beranda</a></li>
    <li><a href="/proyek">Proyek</a></li>
  </ul>
</nav>
<a href="/kontak">Kontak</a>
```

Untuk setiap selector, sebutkan tautan mana yang kena:

a. `a`
b. `.menu a`
c. `.menu > a`
d. `li:first-child a`

## Soal 2: Hitung specificity

Hitung skor (id, class, elemen) untuk:

a. `h1`
b. `.kartu .judul`
c. `#utama .kartu p`
d. `input[type="email"]`
e. `a:hover`

## Soal 3: Siapa yang menang?

```css
.tombol { background: blue; }
button { background: gray; }
.form .tombol { background: green; }
.tombol { background: orange; }
```

```html
<form class="form">
  <button class="tombol">Kirim</button>
</form>
```

Apa warna latar tombol? Jelaskan langkah menentukannya.

## Soal 4: Hitung lebar

```css
.kotak {
  width: 200px;
  padding: 10px 30px;
  border: 2px solid black;
  margin: 15px;
}
```

a. Berapa lebar yang terlihat (sampai tepi border) dengan `box-sizing: content-box`?
b. Dengan `box-sizing: border-box`?
c. Dengan `border-box`, berapa lebar area content?
d. Apakah margin termasuk dalam hitungan lebar yang terlihat?

## Soal 5: Jarak vertikal

```css
h2 { margin-bottom: 24px; }
p { margin-top: 16px; }
```

Sebuah `<h2>` langsung diikuti `<p>`. Berapa jarak di antara keduanya? Jelaskan.

## Soal 6: Diwariskan atau tidak?

Kamu menulis `section { color: navy; padding: 20px; }`. Di dalam section ada `<p>`. Apakah
`<p>` ikut berwarna navy? Apakah `<p>` juga punya padding 20px?

## Soal 7: `!important`

Seorang teman menulis `color: red !important;` setiap kali gayanya "tidak mau berubah".
Jelaskan apa masalah dari kebiasaan ini, dan apa yang seharusnya dia periksa.

## Soal 8: Satuan

Kenapa `font-size: 1rem` lebih baik daripada `font-size: 16px` untuk aksesibilitas?
