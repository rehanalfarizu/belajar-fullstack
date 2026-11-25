# Kunci Bab 6. Box Model

[Kembali ke materi](materi.md)

## Level 1

| Kotak | Hitungan | Lebar terlihat |
|---|---|---|
| `.a` | 300 + 10 + 10 + 2 + 2 | 324 px |
| `.b` | `border-box`: width sudah termasuk padding dan border | 300 px |
| `.c` | 50% × 800 = 400, + 20 + 20 + 1 + 1 | 442 px |

## Level 2

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

.kartu {
  max-width: 400px;
  margin: 0 auto 16px;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}
```

`margin: 0 auto 16px` = atas 0, kiri-kanan auto, bawah 16px. Jarak antarkartu hanya dari `margin-bottom`,
jadi tidak ada margin collapse yang membingungkan.

## Level 3

Penyebab: setiap kolom lebarnya 50% dari 600 = 300px **isi**, ditambah padding 32 dan border 4, jadi 336px.
Dua kolom = 672px, lebih dari 600, sehingga kolom kedua turun.

Perbaikan satu baris:

```css
.kolom { box-sizing: border-box; }
```

Sekarang setiap kolom 300px termasuk padding dan border, dua kolom pas 600px.

Catatan: kedua `div` di HTML sengaja ditulis menempel tanpa spasi. Elemen `inline-block` memperlakukan
spasi atau enter di antaranya sebagai spasi teks (sekitar 4px), yang juga bisa membuat kolom turun. Ini
salah satu alasan layout modern memakai flexbox (bab 8).
