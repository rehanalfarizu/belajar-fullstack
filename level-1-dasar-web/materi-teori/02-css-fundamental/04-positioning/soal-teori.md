# Soal Teori: Positioning

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Pilih `position`

a. Tombol "kembali ke atas" yang selalu ada di pojok kanan bawah layar
b. Label "BARU" di pojok kiri atas sebuah kartu
c. Judul bagian di daftar kontak yang menempel di atas saat digulir, lalu diganti judul
   bagian berikutnya
d. Kartu yang menjadi patokan untuk labelnya

## Soal 2: Badge yang lari

```css
.kartu { border: 1px solid #ddd; }
.badge { position: absolute; top: 8px; right: 8px; }
```

Semua badge dari 12 kartu menumpuk di pojok kanan atas **halaman**. Kenapa? Perbaiki.

## Soal 3: Isi yang tertutup

Kamu membuat navbar `position: fixed; top: 0;` setinggi 70px. Judul halaman sekarang
tertutup navbar. Kenapa terjadi, dan bagaimana memperbaikinya?

## Soal 4: Sticky yang tidak menempel

```css
.header-tabel {
  position: sticky;
  background: white;
}
```

Header tabel ikut tergulir dan tidak pernah menempel. Sebutkan penyebab yang paling mungkin,
dan satu penyebab lain yang juga perlu dicek.

## Soal 5: z-index 9999

```html
<header class="header">           <!-- position: relative; z-index: 1 -->
  <ul class="dropdown">...</ul>   <!-- position: absolute; z-index: 9999 -->
</header>
<main class="konten">...</main>   <!-- position: relative; z-index: 2 -->
```

Dropdown terbuka ke bawah, tapi tertutup oleh `.konten`. Kenapa angka 9999 tidak membantu?
Apa perbaikannya?

## Soal 6: Dropdown terpotong

Dropdown di dalam sebuah kartu hanya terlihat setengah, sisanya hilang di tepi kartu.
Properti apa yang paling mungkin menjadi penyebabnya?

## Soal 7: Tata letak dengan absolute

Seorang teman menyusun tiga kolom halaman dengan `position: absolute` dan `left: 0`,
`left: 33%`, `left: 66%`. Di laptopnya terlihat rapi. Apa yang kemungkinan terjadi di HP
atau saat isinya bertambah panjang? Apa yang sebaiknya dipakai?
