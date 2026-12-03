# Bab 10. Responsive

> Prasyarat: [Bab 9](../bab-09-grid/materi.md) dan Kelas HTML bab 13 (meta viewport). Kode contoh di folder
> [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

**Responsive** artinya satu halaman tampil baik di HP, tablet, dan laptop. Sebagian besar pengunjung
website membuka dari HP, jadi ini bukan tambahan, tapi syarat.

Tiga bahan responsive:

1. `<meta name="viewport" content="width=device-width, initial-scale=1.0">` (Kelas HTML bab 13). Tanpa
   ini, semua CSS di bab ini tidak berarti apa-apa di HP.
2. Tata letak fleksibel: `max-width`, `%`, `fr`, flexbox wrap, grid auto-fit (bab 6, 8, 9).
3. **Media query** untuk perubahan yang tidak bisa dicapai dengan fleksibilitas saja.

## 10.1 Media query, mobile first

Kode: `contoh/01-media-query.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Media Query Mobile First</title>
  <style>
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    /* 1. gaya dasar untuk layar kecil (HP) */
    body { margin: 0; font-family: system-ui, sans-serif; }

    .tata-letak {
      display: grid;
      gap: 16px;
      padding: 16px;
    }

    .isi, .samping {
      padding: 16px;
      background-color: #f1f5f9;
    }

    /* 2. mulai lebar 768px: dua kolom */
    @media (min-width: 768px) {
      .tata-letak {
        grid-template-columns: 2fr 1fr;
        padding: 32px;
      }
    }

    /* 3. mulai lebar 1200px: batasi lebar dan tengahkan */
    @media (min-width: 1200px) {
      .tata-letak {
        max-width: 1100px;
        margin: 0 auto;
      }
    }
  </style>
</head>
<body>
  <main class="tata-letak">
    <article class="isi">
      <h1>Berita Perpustakaan</h1>
      <p>Isi utama artikel.</p>
    </article>
    <aside class="samping">
      <h2>Artikel lain</h2>
      <p>Daftar tautan.</p>
    </aside>
  </main>
</body>
</html>
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| Aturan di luar `@media` | Berlaku untuk **semua** layar. Ditulis untuk HP dulu: satu kolom. |
| `@media (min-width: 768px) { ... }` | Aturan di dalamnya hanya berlaku kalau lebar jendela **minimal** 768 px. Menimpa aturan dasar karena ditulis lebih akhir (bab 3). |
| `@media (min-width: 1200px)` | Penambahan untuk layar besar. |

**Mobile first** = tulis untuk layar kecil dulu, lalu tambahkan dengan `min-width`. Hasilnya CSS lebih
pendek, karena tata letak HP biasanya paling sederhana (semua bertumpuk).

Titik pecah (*breakpoint*) seperti 768 bukan angka sakral. Cara memilihnya: kecilkan jendela pelan-pelan,
dan saat tampilan mulai jelek, di situlah breakpoint-nya.

### Hasilnya (dari percobaan)

| Lebar jendela | Tata letak |
|---|---|
| 375 px | satu kolom, aside di bawah artikel |
| 900 px | dua kolom 2 : 1 |
| 1400 px | dua kolom, lebar total 1100 px di tengah |

### Mencoba di DevTools

Ikon **Toggle device toolbar** (`Ctrl+Shift+M`): pilih perangkat atau atur lebar sendiri. Di panel Styles,
aturan di dalam `@media` yang tidak aktif tidak ditampilkan untuk elemen itu, dan yang aktif diberi label
media query-nya.

## 10.2 Gambar dan huruf yang fleksibel

Kode: `contoh/02-media-fleksibel.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gambar dan Huruf Fleksibel</title>
  <style>
    img {
      max-width: 100%;   /* tidak pernah lebih lebar dari wadahnya */
      height: auto;      /* tinggi mengikuti, tidak gepeng */
    }

    h1 {
      /* minimal 1.75rem, ideal 5% lebar layar, maksimal 3rem */
      font-size: clamp(1.75rem, 5vw, 3rem);
    }
  </style>
</head>
<body>
  <h1>Judul yang menyesuaikan layar</h1>
  <img src="sampul.svg" alt="Sampul buku berwarna biru" width="800" height="400">
</body>
</html>
```

### Penjelasan kode

- `img { max-width: 100%; height: auto; }`: aturan wajib di setiap proyek. Gambar 800 px tetap 800 px di
  layar lebar, tapi menyusut di HP. `width`/`height` di HTML tetap ditulis supaya browser menyiapkan ruang
  (Kelas HTML bab 7).
- `clamp(min, ideal, maks)`: nilai yang bergerak mengikuti `vw` tapi tidak pernah di bawah minimum atau di
  atas maksimum.

### Hasilnya (dari percobaan)

| Lebar jendela | Lebar gambar | Ukuran judul |
|---|---|---|
| 375 px | 359 px | 28 px (batas minimum 1.75rem) |
| 1000 px | 800 px | 48 px (batas maksimum 3rem, karena 5vw = 50 px) |

## Kesalahan umum

- Lupa meta viewport.
- Desktop first dengan `max-width` di mana-mana, sehingga banyak aturan yang harus dibatalkan untuk HP.
- Terlalu banyak breakpoint. Biasanya dua atau tiga cukup, dan banyak komponen tidak butuh sama sekali
  berkat flex-wrap dan grid auto-fit.
- Hanya mengecek di laptop dengan jendela dikecilkan. Cek juga di HP sungguhan: ukuran sentuh, teks kecil,
  dan menu.
- Target sentuh terlalu kecil. Tombol dan tautan di HP minimal sekitar 44×44 px.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-media-query.html`. Cek di lebar 375, 900, dan 1400.

**Selesai kalau:**
- [ ] Tata letak berubah sesuai tabel di materi.

### Level 1: Satu media query

File: [`latihan/01-profil.html`](latihan/01-profil.html)

Buat kartu profil: foto bulat dan teks. Di HP foto di atas teks dan semuanya rata tengah. Mulai 600px foto di kiri dan teks di kanan, rata kiri. Mobile first.

**Selesai kalau:**
- [ ] Hanya satu `@media (min-width: 600px)`.
- [ ] Di 375px tidak ada scroll menyamping.

### Level 2: Navbar responsif

File: [`latihan/02-navbar.html`](latihan/02-navbar.html)

Ambil navbar dari bab 8. Di HP: logo di atas, menu di bawahnya dengan tautan berjajar yang boleh turun baris (`flex-wrap`). Mulai 768px: logo kiri, menu kanan dalam satu baris. Setiap tautan menu punya area sentuh minimal 44px tingginya.

**Selesai kalau:**
- [ ] Di 375px semua tautan terlihat dan mudah disentuh.
- [ ] Di 1024px satu baris rapi.

### Level 3: Audit dan perbaiki halaman desktop-only

File: [`latihan/03-perbaiki.html`](latihan/03-perbaiki.html)

Halaman di file ini hanya bagus di laptop. Buka di mode perangkat 375px, catat di `jawaban.md` semua masalah yang kamu temukan (minimal lima), lalu tulis ulang CSS-nya secara mobile first.

**Selesai kalau:**
- [ ] Minimal lima masalah tercatat.
- [ ] Halaman rapi di 375, 768, dan 1280 tanpa scroll menyamping.

## Ringkasan

- Meta viewport + tata letak fleksibel + media query.
- Mobile first: gaya dasar untuk HP, tambahkan dengan `@media (min-width: ...)`.
- `img { max-width: 100%; height: auto; }` dan `clamp()` untuk ukuran yang mengalir.

Berikutnya: [Bab 11. Position](../bab-11-position/materi.md)
