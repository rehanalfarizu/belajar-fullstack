# Kunci Jawaban: Responsive dan Grid

---

## Soal 1

**Meta viewport tidak ada** atau salah tulis di `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

Tanpa itu, browser HP menampilkan halaman seolah selebar sekitar 980px lalu mengecilkannya,
sehingga media query untuk layar kecil tidak pernah terpicu.

## Soal 2

a. 375px → **putih** (tidak ada media query yang terpenuhi).
b. 768px → **kuning** (`min-width: 768px` terpenuhi karena 768 ≥ 768).
c. 900px → **kuning**.
d. 1440px → **hijau**. Kedua media query terpenuhi, tapi yang hijau ditulis belakangan
   dengan specificity yang sama, jadi menang.

## Soal 3

```css
.produk {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .produk {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## Soal 4

Ruang yang dibagi: 860 − 200 (kolom tetap) − 40 (dua gap × 20px) = 620px.
Bagian: 1 + 2 = 3. Satu bagian = 620 / 3 ≈ 206,7px.

- Kolom 1: **200px**
- Kolom 2: **≈ 206,7px**
- Kolom 3: **≈ 413,3px**

## Soal 5

"Buat kolom sebanyak yang muat. Setiap kolom tidak boleh lebih sempit dari 250px, dan
kalau ada sisa ruang, bagi rata ke semua kolom."

- 375px → **1 kolom** (dua kolom butuh 500px).
- 800px → **3 kolom** (3 × 250 = 750 ≤ 800).
- 1100px → **4 kolom** (4 × 250 = 1000 ≤ 1100).

Dengan gap, jumlahnya bisa berkurang. Misalnya di 800px dengan gap 16px, tiga kolom butuh
750 + 32 = 782px, masih muat.

## Soal 6

Kemungkinan penyebab:

- Ada elemen dengan **lebar tetap** lebih besar dari layar HP, misalnya `width: 1200px`.
- **Gambar** tanpa `max-width: 100%`.
- Elemen dengan `margin` atau posisi negatif yang keluar dari layar.
- Teks panjang tanpa spasi (URL panjang) yang tidak dipotong.

Cara memeriksa: buka DevTools dalam mode perangkat, lalu sorot elemen satu per satu di tab
Elements. Elemen yang kotaknya melebar keluar layar adalah tersangkanya. Cara cepat: untuk
sementara tambahkan `* { outline: 1px solid red; }` supaya semua kotak terlihat.

## Soal 7

- **HTML**: struktur navbar, tombol ☰ (`<button>` dengan label yang jelas, misalnya
  `aria-label="Buka menu"`), dan daftar tautan.
- **CSS**: di HP, daftar tautan disembunyikan dan tombol ☰ ditampilkan. Saat ada class
  `.terbuka`, daftar tautan ditampilkan. Di layar lebar (media query), tombol ☰
  disembunyikan dan daftar tautan selalu tampil berjejer.
- **JavaScript**: saat tombol ditekan, menambah atau menghapus class `.terbuka`.

JavaScript hanya mengganti class. Tampilan tetap diatur oleh CSS.
