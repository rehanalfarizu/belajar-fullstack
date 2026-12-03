# Kunci Bab 11. Elemen Semantik

[Kembali ke materi](materi.md)

## Level 1

Jawaban berbeda untuk setiap portal. Pola umum:

| Bagian halaman | Elemen |
|---|---|
| Logo dan nama portal di atas | `header` |
| Menu kategori (Nasional, Olahraga, Tekno) | `nav` di dalam `header` |
| Area berita utama | `main` |
| Satu berita lengkap | `article` |
| Subjudul di dalam berita | `section` (kalau punya heading) |
| Kolom "Terpopuler" di samping | `aside` |
| Hak cipta, tentang kami, pedoman media siber | `footer` |

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Belajar HTML dari Nol | Blog Rehan</title>
</head>
<body>
  <header>
    <p>Blog Rehan</p>
    <nav>
      <a href="#">Beranda</a> |
      <a href="#">Artikel</a> |
      <a href="#">Tentang</a>
    </nav>
  </header>

  <main>
    <article>
      <h1>Belajar HTML dari Nol</h1>
      <p>Ditulis <time datetime="2026-11-25">25 November 2026</time></p>

      <section>
        <h2>Minggu pertama</h2>
        <p>Saya belajar tag, elemen, dan atribut.</p>
      </section>

      <section>
        <h2>Minggu kedua</h2>
        <p>Saya membuat tabel jadwal dan form pendaftaran.</p>
      </section>

      <section>
        <h2>Tanya Jawab</h2>
        <details>
          <summary>Berapa lama belajar HTML?</summary>
          <p>Dasarnya sekitar dua minggu, kalau rutin.</p>
        </details>
        <details>
          <summary>Perlu laptop yang kuat?</summary>
          <p>Tidak. VS Code dan browser sudah cukup.</p>
        </details>
        <details>
          <summary>Setelah HTML belajar apa?</summary>
          <p>CSS, lalu JavaScript.</p>
        </details>
      </section>
    </article>

    <aside>
      <h2>Artikel lain</h2>
      <ul>
        <li><a href="#">Memasang VS Code</a></li>
        <li><a href="#">Belajar Git</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Rehan</p>
  </footer>
</body>
</html>
```

Satu-satunya `h1` adalah judul artikel, karena itulah topik halaman. Nama blog di `header` cukup `p`
(boleh juga diberi gaya agar besar dengan CSS).

## Level 3

```html
<header>
  <p>Toko Buku</p>
  <nav>
    <a href="#">Beranda</a> <a href="#">Promo</a>
  </nav>
</header>
<main>
  <h1>Buku Terbaru</h1>
  <article>
    <h2>Laskar Pelangi</h2>
    <p>Rp85.000</p>
  </article>
  <article>
    <h2>Bumi Manusia</h2>
    <p>Rp120.000</p>
  </article>
</main>
<aside>
  <p>Promo minggu ini: diskon 20%</p>
</aside>
<footer>
  <p>Toko Buku 2026. Promo berakhir <time datetime="2026-11-30">30-11-2026</time>.</p>
</footer>
```

| Sebelum | Sesudah | Alasan |
|---|---|---|
| `div.atas` | `header` | Bagian kepala situs |
| `div.logo` | `p` | Teks nama toko. (Bukan `h1`: `h1` dipakai untuk topik halaman.) |
| `div.menu` | `nav` | Menu utama |
| `div.isi` | `main` | Isi utama, satu per halaman |
| `div.produk` | `article` | Setiap produk bisa berdiri sendiri |
| `div.judul` | `h2` | Judul produk |
| `div` harga | `p` | Teks biasa |
| `div.samping` | `aside` | Info sampingan |
| `div.bawah` | `footer` | Bagian kaki |

Di DevTools → Accessibility, landmark yang muncul: `banner` (header), `navigation`, `main`,
`complementary` (aside), dan `contentinfo` (footer).
