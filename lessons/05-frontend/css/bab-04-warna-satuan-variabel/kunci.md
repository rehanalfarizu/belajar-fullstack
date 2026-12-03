# Kunci Bab 4. Warna, Satuan, dan Variabel

[Kembali ke materi](materi.md)

## Level 1

Contoh untuk warna `tomato`:

```css
.a { background-color: tomato; }
.b { background-color: #ff6347; }
.c { background-color: rgb(255, 99, 71); }
.d { background-color: hsl(9, 100%, 64%); }
```

## Level 2

Dengan `font-size: 1.2em` dan ukuran awal 16 px:

| Tingkat | Ukuran |
|---|---|
| 1 | 19.2 px (1.2 × 16) |
| 2 | 23.04 px (1.2 × 19.2) |
| 3 | 27.648 px (1.2 × 23.04) |

Dengan `1.2rem`, ketiganya **19.2 px**, karena `rem` selalu dihitung dari `html`, bukan dari induk.

## Level 3

```css
:root {
  --warna-utama: #1d4ed8;
  --warna-latar: #ffffff;
  --warna-teks: #1e293b;
  --jarak: 1rem;
}

.tema-gelap {
  --warna-utama: #60a5fa;
  --warna-latar: #0f172a;
  --warna-teks: #e2e8f0;
}

body {
  background-color: var(--warna-latar);
  color: var(--warna-teks);
}

.kartu {
  padding: var(--jarak);
  border: 1px solid var(--warna-utama);
}

.kartu h2 {
  color: var(--warna-utama);
}

.kartu button {
  background-color: var(--warna-utama);
  color: var(--warna-latar);
  padding: calc(var(--jarak) / 2) var(--jarak);
}
```

Perhatikan: `.tema-gelap` tidak menyentuh satu pun aturan komponen. Ia hanya mengganti nilai variabel, dan
semua aturan yang memakai `var()` ikut berubah. Pola yang sama dipakai situs sungguhan untuk mode gelap.
