# Soal Teori: Responsive dan Grid

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Meta viewport

Halamanmu sudah punya media query, tapi saat dibuka di HP tampilannya tetap seperti versi
laptop yang mengecil. Apa kemungkinan penyebab pertama yang kamu cek?

## Soal 2: Kapan berlaku?

```css
.kotak { background: white; }

@media (min-width: 768px) {
  .kotak { background: yellow; }
}

@media (min-width: 1024px) {
  .kotak { background: green; }
}
```

Apa warna `.kotak` di layar selebar:

a. 375px
b. 768px
c. 900px
d. 1440px

## Soal 3: Mobile first

Ubah CSS desktop first ini menjadi mobile first (hasil tampilannya harus sama):

```css
.produk {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 767px) {
  .produk {
    grid-template-columns: 1fr;
  }
}
```

## Soal 4: Baca aturan Grid

```css
.galeri {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  gap: 20px;
}
```

Wadahnya selebar 860px. Berapa lebar setiap kolom?

## Soal 5: auto-fit dan minmax

Jelaskan dengan kata sendiri arti `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));`.
Kira-kira berapa kolom yang muncul di layar 375px, 800px, dan 1100px (abaikan gap dan
padding)?

## Soal 6: Geser ke samping

Di HP, halamanmu bisa digeser ke kanan dan ada ruang kosong. Sebutkan dua kemungkinan
penyebab dan cara memeriksanya.

## Soal 7: Hamburger

Jelaskan pembagian tugas HTML, CSS, dan JavaScript dalam membuat menu hamburger yang
responsive.
