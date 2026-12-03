# Kunci Bab 3. Cascade, Spesifisitas, dan Pewarisan

[Kembali ke materi](materi.md)

## Level 1

| Selector | Skor (id, class, elemen) |
|---|---|
| `#utama .kartu p` | (1, 1, 1) |
| `.menu a:hover` | (0, 2, 1): `:hover` dihitung seperti class |
| `ul li.aktif` | (0, 1, 2) |
| `[type="email"]` | (0, 1, 0): atribut dihitung seperti class |
| `nav a` | (0, 0, 2) |

Urutan dari paling kuat: `#utama .kartu p` → `.menu a:hover` → `ul li.aktif` → `[type="email"]` → `nav a`.

## Level 2

Skor: `#daftar li` (1,0,1), `li.penting` (0,1,1), `ul li` (0,0,2), `.penting` (0,1,0) tapi `!important`,
`li` (0,0,1), `#daftar .habis` (1,1,0).

| Item | Warna | Kenapa |
|---|---|---|
| Satu | hijau | Yang cocok: `#daftar li`, `ul li`, `li`. Skor id paling tinggi. |
| Dua | oranye | `.penting` memakai `!important`, mengalahkan `#daftar li` walaupun skornya lebih rendah |
| Tiga | cokelat | `#daftar .habis` (1,1,0) mengalahkan `#daftar li` (1,0,1): id sama, class lebih banyak |
| Empat | oranye | `!important` tetap menang atas `#daftar .habis` |
| Lima | oranye | `!important` di stylesheet bahkan mengalahkan atribut `style` biasa. Hanya `style` yang juga `!important` yang bisa mengalahkannya |

Item Lima adalah alasan terbaik untuk menghindari `!important`: atribut `style` pun kalah.

## Level 3

Masalah awalnya: `#konten button` punya skor (1,0,1), mengalahkan semua aturan class (0,1,0). Solusi yang
rapi: jangan pakai id untuk gaya.

```css
button {
  background-color: black;
  color: white;
}

.tombol-utama {
  background-color: blue;
}

.tombol-bahaya {
  background-color: red;
}

.kartu-nonaktif button {
  background-color: gray;
}
```

- `.tombol-utama` (0,1,0) mengalahkan `button` (0,0,1).
- `.kartu-nonaktif button` (0,1,1) mengalahkan `.tombol-utama` (0,1,0), jadi tombol di kartu nonaktif abu-abu.

Kalau `#konten button` harus tetap ada, setiap aturan lain perlu dinaikkan menjadi `#konten .tombol-utama`
dan seterusnya. Bisa, tapi kamu baru saja melihat kenapa id membuat CSS sulit dirawat.
