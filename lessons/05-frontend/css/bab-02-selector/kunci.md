# Kunci Bab 2. Selector

[Kembali ke materi](materi.md)

## Level 1

```css
h2 {
  color: green;
}

.intro {
  font-size: 20px;
}

#promo {
  background-color: yellow;
}

li.baru {
  font-weight: bold;
}
```

`li.baru` dan `.baru` sama-sama benar di sini. `li.baru` lebih spesifik: hanya `li`.

## Level 2

```css
nav {
  background-color: #1e3a8a;
}

nav a {
  color: white;
}

ul.menu > li {
  font-style: italic;
}

h2 + p {
  font-size: 18px;
}
```

Catatan untuk (b): `font-style` **diwariskan** (bab 3). `li` di submenu berada di dalam `li` "Fiksi"
yang miring, sehingga ikut miring walaupun selectornya tidak mengenainya. Untuk benar-benar membatasi,
tambahkan:

```css
ul.menu ul li {
  font-style: normal;
}
```

Ini contoh bagus kenapa hasil di browser harus selalu dicek, bukan hanya selectornya.

## Level 3

```css
input[type="email"],
input[type="password"] {
  border: 2px solid #1d4ed8;
}

input[required] {
  border-left: 6px solid #b91c1c;
}

a[href$=".pdf"]::after {
  content: " (PDF)";
}
```

- `^=` diawali, `$=` diakhiri, `*=` mengandung.
- `[required]` memilih elemen yang **punya** atribut itu, apa pun nilainya.
- `::after` membuat "elemen tambahan" setelah isi elemen. Isinya ditentukan `content`. Dibahas di bab 12.
- Input email punya `required`, jadi kena dua aturan: garis biru dan garis kiri merah. Aturan yang ditulis
  belakangan menang untuk sisi kiri (bab 3).
