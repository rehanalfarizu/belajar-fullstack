# Bab 12. Pseudo-class, Transisi, dan Animasi

> Prasyarat: [Bab 11](../bab-11-position/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 12.1 Pseudo-class: gaya untuk **keadaan**

Pseudo-class ditulis dengan **satu titik dua** dan memilih elemen dalam keadaan tertentu.

Kode: `contoh/01-pseudo-class.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pseudo-class</title>
  <style>
    a:hover {
      color: #b91c1c;
    }

    a:focus-visible,
    button:focus-visible {
      outline: 3px solid #f59e0b;
      outline-offset: 2px;
    }

    button:active {
      transform: scale(0.95);
    }

    .daftar li:nth-child(odd) {
      background-color: #f1f5f9;
    }

    .daftar li:first-child {
      font-weight: bold;
    }

    .daftar li:not(:last-child) {
      border-bottom: 1px solid #cbd5e1;
    }
  </style>
</head>
<body>
  <p><a href="#">Arahkan kursor atau tekan Tab ke tautan ini</a></p>
  <button type="button">Tombol</button>
  <ul class="daftar">
    <li>Satu</li>
    <li>Dua</li>
    <li>Tiga</li>
    <li>Empat</li>
    <li>Lima</li>
  </ul>
</body>
</html>
```

### Penjelasan kode

| Pseudo-class | Aktif saat |
|---|---|
| `:hover` | Kursor di atas elemen. **Tidak ada di HP**, jangan simpan informasi penting hanya di hover. |
| `:focus-visible` | Elemen mendapat fokus dari **keyboard** (Tab). Browser tidak memunculkannya saat diklik mouse. |
| `:active` | Sedang ditekan |
| `:first-child`, `:last-child` | Anak pertama/terakhir dari induknya |
| `:nth-child(odd)` | Anak ke-1, 3, 5, ... (`even` untuk genap, `3n` untuk setiap ketiga) |
| `:not(...)` | Kebalikan dari selector di dalamnya |

### Hasilnya (dari percobaan)

- Item daftar ke-1, 3, 5 berlatar abu-abu muda. "Satu" tebal.
- Garis bawah ada di item 1–4, tidak di "Lima" (`:not(:last-child)`).
- Tekan Tab: tautan mendapat garis oranye 3 px di sekelilingnya.

**Jangan pernah** menulis `outline: none` tanpa pengganti. Garis fokus adalah satu-satunya cara pengguna
keyboard tahu sedang di mana.

## 12.2 Pseudo-element: bagian "tambahan" dari elemen

Pseudo-element ditulis dengan **dua titik dua**.

Kode: `contoh/02-pseudo-element.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pseudo-element</title>
  <style>
    .wajib::after {
      content: " *";
      color: #b91c1c;
    }

    .artikel::first-letter {
      font-size: 2.5em;
      font-weight: bold;
      float: left;
      line-height: 1;
      margin-right: 4px;
    }
  </style>
</head>
<body>
  <p class="wajib">Nama</p>
  <p class="artikel">Perpustakaan kampus memiliki lebih dari sepuluh ribu koleksi buku cetak dan digital.</p>
</body>
</html>
```

| Pseudo-element | Arti |
|---|---|
| `::before`, `::after` | Isi tambahan sebelum/sesudah isi elemen. **Wajib** ada `content`, walaupun kosong (`content: ""`) untuk bentuk dekoratif. |
| `::first-letter` | Huruf pertama |
| `::placeholder` | Teks placeholder di input |
| `::selection` | Teks yang sedang diblok |

### Hasilnya

"Nama" diikuti bintang merah. Huruf "P" di awal paragraf besar, tebal, dan teks mengalir di sampingnya.

Isi dari `content` tidak bisa diblok atau disalin, dan pembacaannya oleh pembaca layar tidak konsisten.
Pakai hanya untuk hiasan, bukan informasi penting.

## 12.3 Transisi

Kode: `contoh/03-transisi.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Transisi</title>
  <style>
    .tombol {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      background-color: #1d4ed8;
      color: white;
      transition: background-color 200ms ease, transform 200ms ease;
    }

    .tombol:hover,
    .tombol:focus-visible {
      background-color: #1e3a8a;
      transform: translateY(-2px);
    }
  </style>
</head>
<body>
  <button type="button" class="tombol">Arahkan kursor</button>
</body>
</html>
```

### Penjelasan kode

`transition: background-color 200ms ease, transform 200ms ease;`

| Bagian | Arti |
|---|---|
| `background-color` | Property yang dianimasikan saat nilainya berubah |
| `200ms` | Durasi. 150–300 ms terasa responsif. Lebih dari 500 ms terasa lambat. |
| `ease` | Kurva kecepatan: pelan di awal dan akhir |

`transform: translateY(-2px)` menggeser tombol 2 px ke atas tanpa mengubah alur halaman. `transform` dan
`opacity` adalah property yang paling ringan dianimasikan.

### Hasilnya

Saat kursor masuk atau tombol mendapat fokus, warnanya menggelap dan tombol naik sedikit, **berangsur**
selama 0.2 detik, bukan meloncat.

## 12.4 Animasi dengan `@keyframes`

Kode: `contoh/04-animasi.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Animasi</title>
  <style>
    @keyframes putar {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }

    .pemuat {
      width: 48px;
      height: 48px;
      border: 6px solid #cbd5e1;
      border-top-color: #1d4ed8;
      border-radius: 50%;
      animation: putar 1s linear infinite;
    }

    /* hormati pengguna yang meminta gerakan dikurangi */
    @media (prefers-reduced-motion: reduce) {
      .pemuat {
        animation-duration: 3s;
      }
    }
  </style>
</head>
<body>
  <div class="pemuat" role="status" aria-label="Memuat"></div>
</body>
</html>
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `@keyframes putar { from {...} to {...} }` | Mendefinisikan animasi bernama `putar`: dari 0 ke 360 derajat |
| `animation: putar 1s linear infinite;` | Jalankan `putar`, satu putaran per detik, kecepatan rata, berulang terus |
| `@media (prefers-reduced-motion: reduce)` | Pengguna yang mengaktifkan "kurangi gerakan" di sistem operasinya (sebagian orang pusing melihat gerakan). Di sini putaran diperlambat. |

Beda transisi dan animasi: transisi butuh pemicu (perubahan keadaan, misalnya hover). Animasi berjalan
sendiri.

## Kesalahan umum

- `outline: none` tanpa gaya fokus pengganti.
- Informasi hanya muncul saat hover, sehingga tidak terlihat di HP.
- `::before`/`::after` tanpa `content`, sehingga tidak muncul sama sekali.
- `transition: all`: semua perubahan ikut dianimasikan, termasuk yang tidak diinginkan.
- Animasi `width`, `height`, `top`, `left`: berat dan patah-patah. Pakai `transform`.
- Mengabaikan `prefers-reduced-motion`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-pseudo-class.html`. Uji dengan mouse dan dengan Tab.

**Selesai kalau:**
- [ ] Semua keadaan bekerja seperti di materi.

### Level 1: Tabel belang dan tautan

File: [`latihan/01-belang.html`](latihan/01-belang.html)

Buat tabel 10 baris. Baris genap berlatar abu-abu muda, baris yang sedang di-hover berlatar biru muda. Tautan di dalam tabel bergaris bawah hanya saat hover dan fokus, dan selalu punya garis fokus yang jelas.

**Selesai kalau:**
- [ ] Belang dan hover bekerja.
- [ ] Tab ke tautan memunculkan garis fokus.

### Level 2: Tombol dengan tiga keadaan

File: [`latihan/02-tombol.html`](latihan/02-tombol.html)

Buat tiga varian tombol (utama, kedua, bahaya) dengan class. Setiap tombol punya keadaan normal, hover, fokus keyboard, ditekan (`:active`), dan nonaktif (`:disabled`). Perubahan warna memakai transisi 150ms.

**Selesai kalau:**
- [ ] 15 keadaan terlihat berbeda dan konsisten.
- [ ] Tombol `disabled` tidak berubah saat di-hover.

### Level 3: Skeleton loading

File: [`latihan/03-skeleton.html`](latihan/03-skeleton.html)

Buat "kerangka pemuatan" untuk kartu buku: kotak abu-abu di posisi gambar, judul, dan dua baris teks, dengan kilau yang bergerak dari kiri ke kanan berulang (petunjuk: `linear-gradient` sebagai `background`, animasikan `background-position`). Di `prefers-reduced-motion: reduce`, kilau berhenti. Uji dengan DevTools → menu ⋮ → More tools → Rendering → Emulate prefers-reduced-motion.

**Selesai kalau:**
- [ ] Kilau bergerak halus berulang.
- [ ] Kilau berhenti saat reduced motion diemulasikan.

## Ringkasan

- Pseudo-class (`:`) untuk keadaan: `:hover`, `:focus-visible`, `:nth-child()`, `:not()`.
- Pseudo-element (`::`) untuk bagian tambahan: `::before`, `::after` (wajib `content`).
- `transition` untuk perubahan keadaan yang halus, `@keyframes` + `animation` untuk gerakan sendiri.
- Fokus keyboard selalu terlihat, dan hormati `prefers-reduced-motion`.

Berikutnya: [Bab 13. Form dan aksesibilitas visual](../bab-13-form-dan-aksesibilitas/materi.md)
