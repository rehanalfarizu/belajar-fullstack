# Kunci Bab 4. Format Teks, Entity, dan Emoji

[Kembali ke materi](materi.md)

## Level 1

```html
<p>
  Buku "Belajar HTML" <del>Rp120.000</del> <ins>Rp90.000</ins>.
  <strong>Hari ini saja!</strong>
  <small>Syarat dan ketentuan berlaku.</small>
</p>
<p><small>&copy; 2026 Toko Buku Kampus</small></p>
```

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catatan HTML</title>
</head>
<body>
  <h1>Catatan HTML</h1>

  <h2><code>&lt;p&gt;</code></h2>
  <p>Membuat paragraf.</p>
  <pre>&lt;p&gt;Ini paragraf.&lt;/p&gt;</pre>

  <h2><code>&lt;a&gt;</code></h2>
  <p>Membuat tautan. Alamat tujuan ditulis di atribut <code>href</code>.</p>
  <pre>&lt;a href="https://developer.mozilla.org"&gt;MDN&lt;/a&gt;</pre>

  <h2><code>&lt;img&gt;</code></h2>
  <p>Menampilkan gambar. Void element, tanpa tag penutup.</p>
  <pre>&lt;img src="foto.jpg" alt="Foto saya"&gt;</pre>
</body>
</html>
```

Kunci: setiap `<` dan `>` yang ingin **ditampilkan** ditulis `&lt;` dan `&gt;`. Tanda kutip di dalam
`pre` boleh ditulis langsung, karena bukan di dalam nilai atribut.

Cara cek cepat: kalau ada gambar atau tautan yang benar-benar muncul, berarti ada `<` yang lupa diganti.

## Level 3

```html
<h2>Kimia</h2>
<p>Air: H<sub>2</sub>O</p>
<p>Karbon dioksida: CO<sub>2</sub></p>
<p>Glukosa: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></p>

<h2>Matematika</h2>
<p>a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></p>

<h2>Biologi</h2>
<p>Tumbuhan membuat makanan sendiri lewat <mark>fotosintesis</mark>.</p>

<h2>Emoji</h2>
<p>Langsung: 🌱</p>
<p>Desimal: &#128187;</p>
<p>Heksadesimal: &#x1F680;</p>
```

- 🌱 = `U+1F331`, 💻 = `U+1F4BB` = desimal 128187, 🚀 = `U+1F680`.
- Untuk mengubah heksadesimal ke desimal, pakai kalkulator mode *Programmer* di Windows/Mac.

Kapan memakai entity:

- **Wajib** untuk `<`, `>`, `&` yang ingin ditampilkan sebagai teks, dan `"` di dalam nilai atribut.
- **Boleh** untuk karakter yang sulit diketik (©, emoji), tapi dengan UTF-8 menulis langsung juga
  benar dan lebih mudah dibaca.
- `&nbsp;` untuk mencegah dua kata terpisah baris.
