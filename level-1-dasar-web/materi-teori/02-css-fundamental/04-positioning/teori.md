# Positioning: Menaruh Elemen di Luar Aliran Biasa

> Waktu baca: 20 menit. Prasyarat: [selector, cascade, dan box model](../01-selector-cascade-dan-box-model/teori.md).

## Kenapa ini penting

Navbar yang tetap di atas saat halaman digulir, label "PROMO" di pojok kartu produk, menu
dropdown, tombol "kembali ke atas" di pojok layar, jendela pop-up: semuanya memakai
`position`. Flexbox dan Grid menyusun elemen **bersama-sama**; `position` memindahkan
elemen **keluar** dari susunan itu.

Properti ini juga sumber bug klasik: dropdown tertutup elemen lain, atau badge yang lari ke
pojok halaman. Memahami aturannya menghemat banyak waktu coba-coba.

## Lima nilai `position`

| Nilai | Masih memakan tempat di aliran? | Posisinya relatif terhadap | Dipakai untuk |
|---|---|---|---|
| `static` (bawaan) | Ya | Tidak bisa digeser | Elemen biasa |
| `relative` | Ya | **Dirinya sendiri** | Menjadi patokan bagi anak `absolute` |
| `absolute` | **Tidak** | **Leluhur terdekat yang bukan `static`** | Badge, dropdown, tooltip |
| `fixed` | **Tidak** | **Layar** (*viewport*) | Navbar tetap, tombol melayang |
| `sticky` | Ya | Normal, lalu "menempel" saat digulir | Header tabel, sidebar |

Setelah `position` selain `static`, elemen bisa digeser dengan `top`, `right`, `bottom`,
`left`.

## `relative` + `absolute`: pasangan paling sering dipakai

Bayangkan sebuah kartu produk dengan label "PROMO" di pojok kanan atas.

```html
<article class="kartu">
  <span class="badge">PROMO</span>
  <img src="kopi.jpg" alt="Kopi susu gula aren" />
  <h3>Kopi Susu</h3>
</article>
```

```css
.kartu {
  position: relative;  /* jadi patokan */
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}
```

Aturan kuncinya: elemen `absolute` mencari **leluhur terdekat** yang `position`-nya bukan
`static`, lalu memposisikan diri terhadap leluhur itu. Kalau tidak ada satu pun, ia
memposisikan diri terhadap halaman. Inilah penyebab badge "lari" ke pojok kanan atas
halaman: kartu lupa diberi `position: relative`.

Analogi: `absolute` adalah stiker. `relative` di kartu berarti "tempelkan stiker di kartu
ini". Tanpa itu, stiker ditempel di dinding (halaman).

Karena `absolute` keluar dari aliran, elemen lain bersikap seolah ia tidak ada. Judul dan
gambar kartu tidak bergeser untuk memberi ruang pada badge.

## `fixed`: menempel di layar

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
}

body {
  padding-top: 64px; /* setinggi navbar, supaya isi tidak tertutup */
}
```

Navbar tetap di tempat walau halaman digulir. Karena keluar dari aliran, isi halaman naik ke
bawah navbar. `padding-top` di `body` mencegah isi paling atas tertutup.

## `sticky`: normal dulu, menempel kemudian

```css
.judul-bagian {
  position: sticky;
  top: 0;
}
```

Elemen ikut bergulir seperti biasa sampai jaraknya ke atas layar tinggal `top: 0`, lalu
menempel. Ia **berhenti menempel** saat wadah induknya habis digulir. Dua syarat yang sering
terlupa:

1. Harus ada `top` (atau `bottom`). Tanpa itu, `sticky` tidak melakukan apa-apa.
2. Leluhurnya tidak boleh memakai `overflow: hidden` yang memotong area gulir.

## `z-index`: siapa di atas siapa

Elemen yang ditumpuk diurutkan dengan `z-index` (berlaku untuk elemen yang `position`-nya
bukan `static`, dan untuk item flex/grid). Angka lebih besar tampil lebih atas.

```css
.dropdown { position: absolute; z-index: 10; }
.navbar   { position: fixed;    z-index: 100; }
.modal    { position: fixed;    z-index: 1000; }
```

### Jebakan: z-index 9999 yang tetap kalah

`z-index` hanya dibandingkan di dalam **kelompok tumpukan** (*stacking context*) yang sama.
Elemen dengan `position` dan `z-index`, atau dengan `opacity` di bawah 1, `transform`, dan
beberapa properti lain, membuat kelompok baru. Anak di dalamnya tidak bisa naik melewati
kelompok induknya, berapa pun angkanya.

```text
.header (z-index: 1)              .konten (z-index: 2)
 └── .dropdown (z-index: 9999)     └── ...
```

Dropdown tetap di **bawah** `.konten`, karena seluruh kelompok `.header` (nilainya 1) kalah
dari `.konten` (nilainya 2). Perbaikannya ada di induk: naikkan `z-index` `.header`, bukan
menambah angka 9 di dropdown.

## Jebakan `overflow: hidden`

```css
.kartu {
  position: relative;
  overflow: hidden; /* supaya sudut gambar ikut membulat */
}
```

Semua anak yang keluar dari batas `.kartu` dipotong, termasuk dropdown atau tooltip
`absolute` yang memang sengaja keluar. Kalau dropdown "terpotong", cari `overflow: hidden`
di leluhurnya.

## Kesalahan umum

- **Lupa `position: relative` di induk**, sehingga elemen `absolute` lari ke pojok halaman.
- **Memakai `absolute` untuk menyusun tata letak.** Elemen bertumpuk tidak beraturan saat
  ukuran layar berubah. Tata letak adalah tugas Flexbox dan Grid.
- **`fixed` tanpa memberi ruang** di `body`, sehingga isi tertutup navbar.
- **`sticky` tanpa `top`.**
- **Menaikkan `z-index` terus-menerus** tanpa memeriksa stacking context induknya.

## Ringkasan

- `relative` = patokan; `absolute` = keluar dari aliran, menempel ke leluhur terdekat yang
  bukan `static`.
- `fixed` menempel ke layar; beri ruang di `body`.
- `sticky` butuh `top`, dan berhenti di akhir induknya.
- `z-index` hanya berlaku di dalam kelompok tumpukan yang sama.
- `overflow: hidden` memotong anak yang keluar batas.

## Lanjut

- Praktikum: [positioning dan navbar](../../../materi-praktikum/02-latihan-css/soal/10-positioning-dan-navbar.md).
- Praktikum tambahan: [tipografi dan warna](../../../materi-praktikum/02-latihan-css/soal/07-typography-dan-warna.md),
  [styling form](../../../materi-praktikum/02-latihan-css/soal/08-form-styling.md), dan
  [animasi dan transisi](../../../materi-praktikum/02-latihan-css/soal/09-animasi-dan-transisi.md).
- Materi berikutnya: [JavaScript](../../03-javascript-fundamental/README.md).
