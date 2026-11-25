# Kunci Jawaban: Positioning

---

## Soal 1

a. `fixed` (dengan `right` dan `bottom`)
b. `absolute`
c. `sticky` (dengan `top: 0`)
d. `relative`

## Soal 2

`.kartu` masih `position: static` (bawaan). Elemen `absolute` mencari leluhur terdekat yang
bukan `static`, dan karena tidak ada, ia memposisikan diri terhadap halaman. Semua badge
mendarat di tempat yang sama.

```css
.kartu {
  position: relative;
  border: 1px solid #ddd;
}
```

## Soal 3

Elemen `fixed` keluar dari aliran dokumen, jadi isi halaman naik seolah navbar tidak ada,
dan bagian paling atas berada di bawah navbar.

```css
body {
  padding-top: 70px;
}
```

## Soal 4

Paling mungkin: **tidak ada `top`**. `sticky` butuh `top` (atau `bottom`) untuk tahu kapan
mulai menempel.

```css
.header-tabel {
  position: sticky;
  top: 0;
  background: white;
}
```

Penyebab lain yang perlu dicek: leluhurnya memakai `overflow: hidden` atau `overflow: auto`,
atau wadah induknya tidak lebih tinggi dari header itu sendiri, sehingga tidak ada ruang
untuk menempel.

## Soal 5

`.header` dengan `position` dan `z-index: 1` membentuk kelompok tumpukan sendiri. Seluruh
isinya, termasuk dropdown, dianggap bernilai 1 saat dibandingkan dengan `.konten` (nilainya
2). Angka 9999 hanya berlaku **di dalam** kelompok `.header`.

Perbaikan: naikkan `z-index` milik `.header` di atas `.konten`, misalnya `z-index: 10`.
Atau hapus `z-index` di `.konten` kalau memang tidak diperlukan.

## Soal 6

`overflow: hidden` di kartu (atau di salah satu leluhurnya). Semua yang keluar dari batas
kartu dipotong, termasuk dropdown. Solusinya: pindahkan `overflow: hidden` ke elemen yang
memang perlu dipotong (misalnya hanya wadah gambar), atau taruh dropdown di luar kartu.

## Soal 7

Elemen `absolute` tidak saling memberi ruang. Kemungkinan yang terjadi:

- Di HP, tiga kolom tetap dipaksa berdampingan dan sangat sempit, atau saling bertumpuk.
- Saat isi satu kolom bertambah panjang, elemen di bawahnya (misalnya footer) tidak ikut
  turun, karena kolom `absolute` tidak memakan tempat di aliran. Footer tertimpa.

Sebaiknya pakai **Grid** (atau Flexbox) untuk tata letak, dan media query untuk mengubah
jumlah kolom di HP.
