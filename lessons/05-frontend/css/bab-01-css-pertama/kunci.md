# Kunci Bab 1. CSS Pertama

[Kembali ke materi](materi.md)

## Level 1

Versi inline:

```html
<h1 style="color: teal; font-size: 36px;">Profil Saya</h1>
```

Versi internal (di dalam `head`):

```html
<style>
  h1 {
    color: teal;
    font-size: 36px;
  }
</style>
```

## Level 2

`02-situs.css`:

```css
body {
  background-color: #f8fafc;
}

h1 {
  color: #1e3a8a;
}

p {
  color: #475569;
}
```

Kedua file HTML punya baris yang sama di `head`:

```html
<link rel="stylesheet" href="02-situs.css">
```

## Level 3

| No. | Kesalahan | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `background-color: #fdf6e3` tanpa titik koma | Browser membaca `#fdf6e3 font-family: sans-serif` sebagai satu nilai yang tidak valid, jadi **dua** deklarasi gagal: latar dan font | Tambah `;` |
| 2 | `colour` | Property tidak dikenal, diabaikan | `color` |
| 3 | `18 px` (ada spasi) | Nilai tidak valid, diabaikan | `18px` |
| 4 | Aturan `p` tidak ditutup `}` | Aturan `footer` dianggap berada **di dalam** aturan `p`. Browser modern membacanya sebagai aturan bersarang `p footer` ("footer di dalam p"), yang tidak cocok dengan elemen mana pun, jadi footer tidak berubah | Tambah `}` setelah `font-size` |

```css
body {
  background-color: #fdf6e3;
  font-family: sans-serif;
}

h1 {
  color: blue;
}

p {
  color: gray;
  font-size: 18px;
}

footer {
  color: gray;
}
```

Pelajaran: CSS tidak pernah memberi pesan error. Kalau tampilan tidak berubah, buka DevTools → Styles dan
cari property yang dicoret atau aturan yang tidak muncul sama sekali.
