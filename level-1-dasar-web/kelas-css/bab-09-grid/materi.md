# Bab 9. Grid

> Prasyarat: [Bab 8](../bab-08-flexbox/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Flexbox menyusun dalam **satu arah**. Grid menyusun dalam **dua arah sekaligus**: baris dan kolom, seperti
tabel, tapi untuk tata letak. Cocok untuk galeri, daftar kartu, dan kerangka halaman.

Pedoman sederhana: deretan satu arah (navbar, deret tombol, isi kartu) → flexbox. Susunan baris dan kolom
yang harus sejajar → grid. Keduanya sering dipakai bersamaan.

## 9.1 Kolom dan jarak

Kode: `contoh/01-grid-dasar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grid Dasar</title>
  <style>
    .galeri {
      display: grid;
      grid-template-columns: repeat(3, 1fr);   /* tiga kolom sama lebar */
      gap: 16px;
    }

    .sel {
      padding: 24px;
      background-color: #fde68a;
    }

    .lebar {
      grid-column: span 2;   /* menempati dua kolom */
    }
  </style>
</head>
<body>
  <div class="galeri">
    <div class="sel">1</div>
    <div class="sel">2</div>
    <div class="sel">3</div>
    <div class="sel">4</div>
    <div class="sel">5</div>
    <div class="sel lebar">6 (dua kolom)</div>
  </div>
</body>
</html>
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `display: grid` | Di wadah. Anak langsungnya menjadi sel grid. |
| `grid-template-columns: repeat(3, 1fr)` | Tiga kolom. `fr` (*fraction*) = bagian dari ruang sisa, jadi tiga kolom sama lebar. Sama dengan `1fr 1fr 1fr`. |
| `grid-template-columns: 200px 1fr 2fr` | Contoh lain: kolom tetap 200 px, sisanya dibagi 1 : 2 |
| `gap: 16px` | Jarak antar baris dan kolom |
| `grid-column: span 2` | Di item: menempati dua kolom |

Baris dibuat otomatis: enam item dengan tiga kolom menjadi dua baris.

### Hasilnya (dari percobaan)

Baris pertama berisi 1, 2, 3. Baris kedua berisi 4, 5. Item 6 butuh dua kolom tapi hanya tersisa satu di
baris kedua, sehingga pindah ke baris ketiga dan menempati dua kolom.

Di DevTools, klik label **grid** di samping elemen `.galeri` di panel Elements: garis-garis grid dan
nomornya muncul di atas halaman.

## 9.2 Kerangka halaman dengan nama area

Kode: `contoh/02-grid-area.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grid Template Areas</title>
  <style>
    .halaman {
      display: grid;
      grid-template-columns: 200px 1fr;
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        "header header"
        "nav    main"
        "footer footer";
      gap: 8px;
      min-height: 100vh;
    }

    header { grid-area: header; }
    nav    { grid-area: nav; }
    main   { grid-area: main; }
    footer { grid-area: footer; }

    header, nav, main, footer {
      padding: 16px;
      background-color: #e0e7ff;
    }
  </style>
</head>
<body>
  <div class="halaman">
    <header>header</header>
    <nav>nav</nav>
    <main>main</main>
    <footer>footer</footer>
  </div>
</body>
</html>
```

### Penjelasan kode

- `grid-template-areas` "menggambar" tata letak dengan nama. Setiap string adalah satu baris, setiap kata
  satu kolom. Nama yang diulang berarti area itu melebar.
- `grid-area: header` di elemen menempatkannya ke area bernama `header`.
- `grid-template-rows: auto 1fr auto`: baris header dan footer setinggi isinya, baris tengah mengambil sisa.
  Dengan `min-height: 100vh`, footer selalu di dasar layar walaupun isinya sedikit.

### Hasilnya

Header selebar penuh di atas, nav 200 px di kiri, main mengisi sisanya, footer selebar penuh di dasar
layar.

## 9.3 Kolom otomatis: `auto-fit` dan `minmax`

Kode: `contoh/03-auto-fit.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grid auto-fit</title>
  <style>
    .kartu-kartu {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .kartu {
      padding: 24px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
    }
  </style>
</head>
<body>
  <div class="kartu-kartu">
    <article class="kartu">Buku 1</article>
    <article class="kartu">Buku 2</article>
    <article class="kartu">Buku 3</article>
    <article class="kartu">Buku 4</article>
    <article class="kartu">Buku 5</article>
  </div>
</body>
</html>
```

### Penjelasan kode

`repeat(auto-fit, minmax(200px, 1fr))` dibaca: "buat kolom sebanyak yang muat, setiap kolom minimal
200 px, dan bagi sisa ruangnya rata."

### Hasilnya (dari percobaan)

| Lebar jendela | Kolom |
|---|---|
| 1000 px | 4 |
| 700 px | 3 |
| 375 px | 1 |

Berbeda dengan flexbox di bab 8, kartu di baris terakhir tetap selebar kartu lain, karena kolomnya
ditentukan grid, bukan oleh kartu itu sendiri.

## Kesalahan umum

- `display: grid` di item, bukan di wadah.
- Menulis `grid-template-areas` dengan jumlah kata per baris yang tidak sama. Seluruh deklarasi diabaikan.
- Memakai grid untuk deretan satu arah yang lebih mudah dengan flexbox, atau sebaliknya.
- Memakai `%` untuk kolom lalu ditambah `gap`, sehingga melebihi 100%. Pakai `fr`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/02-grid-area.html`. Lalu ubah area sehingga nav pindah ke kanan.

**Selesai kalau:**
- [ ] Nav berpindah ke kanan hanya dengan mengubah `grid-template-areas` dan kolom.

### Level 1: Grid Garden dan galeri

File: [`latihan/01-galeri.html`](latihan/01-galeri.html)

Mainkan [Grid Garden](https://cssgridgarden.com/#id) sampai level 20. Lalu buat galeri sembilan kotak dalam grid 3 kolom, di mana kotak pertama menempati dua kolom dan dua baris (`grid-row: span 2`).

**Selesai kalau:**
- [ ] Grid Garden sampai level 20.
- [ ] Kotak pertama 2×2, sisanya mengisi tempat kosong.

### Level 2: Kerangka dashboard

File: [`latihan/02-dashboard.html`](latihan/02-dashboard.html)

Buat kerangka halaman dashboard perpustakaan dengan `grid-template-areas`: header (atas, penuh), sidebar (kiri, 240px), tiga kartu statistik berjajar di atas area utama, tabel peminjaman di bawahnya, footer. Isi setiap area dengan elemen semantik yang sesuai (Kelas HTML bab 11).

**Selesai kalau:**
- [ ] Struktur terlihat jelas di DevTools grid overlay.
- [ ] Elemen semantik, bukan `div` semua.

### Level 3: Katalog responsif

File: [`latihan/03-katalog.html`](latihan/03-katalog.html)

Buat katalog 10 buku (kartu berisi sampul, judul, penulis, status). Kartu memakai grid `auto-fit` dengan lebar minimal 220px. Isi setiap kartu ditata dengan flexbox (status di dasar kartu, seperti bab 8 Level 2). Catat di `jawaban.md` jumlah kolom di lebar 375, 768, dan 1280.

**Selesai kalau:**
- [ ] Semua kartu di satu baris sama tinggi dan status sejajar di dasar.
- [ ] Jumlah kolom berubah tanpa media query.

## Ringkasan

- `display: grid` + `grid-template-columns` + `gap`. Satuan `fr` membagi ruang sisa.
- `grid-column: span N` untuk item yang melebar.
- `grid-template-areas` untuk kerangka halaman yang mudah dibaca.
- `repeat(auto-fit, minmax(X, 1fr))` untuk kartu responsif tanpa media query.

Berikutnya: [Bab 10. Responsive](../bab-10-responsive/materi.md)
