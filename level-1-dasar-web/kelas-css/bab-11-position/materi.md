# Bab 11. Position

> Prasyarat: [Bab 10](../bab-10-responsive/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Flexbox dan grid menyusun elemen **di dalam alur** halaman. `position` dipakai untuk kasus khusus:
lencana di pojok kartu, header yang menempel, tombol yang melayang, menu dropdown.

## 11.1 Nilai `position`

| Nilai | Masih di alur? | Patokan `top`/`right`/`bottom`/`left` | Dipakai untuk |
|---|---|---|---|
| `static` (bawaan) | ya | tidak berlaku | semua elemen biasa |
| `relative` | ya, ruang aslinya tetap | posisi aslinya sendiri | patokan untuk anak `absolute` |
| `absolute` | **tidak**, elemen lain mengisi tempatnya | leluhur terdekat yang `position`-nya bukan `static` | lencana, ikon di pojok, dropdown |
| `fixed` | tidak | jendela browser | tombol melayang, banner cookie |
| `sticky` | ya, sampai batasnya tercapai | jendela, di dalam induknya | header atau judul tabel yang menempel |

## 11.2 `relative` + `absolute`

Kode: `contoh/01-relative-absolute.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Relative dan Absolute</title>
  <style>
    .kartu {
      position: relative;      /* jadi patokan untuk anak yang absolute */
      max-width: 300px;
      padding: 24px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
    }

    .lencana {
      position: absolute;      /* keluar dari alur, ditempatkan relatif ke .kartu */
      top: -10px;
      right: -10px;
      padding: 4px 8px;
      background-color: #dc2626;
      color: white;
      border-radius: 999px;
      font-size: 0.75rem;
    }
  </style>
</head>
<body>
  <article class="kartu">
    <span class="lencana">Baru</span>
    <h2>Filosofi Teras</h2>
    <p>Henry Manampiring</p>
  </article>
</body>
</html>
```

### Penjelasan kode

1. `.kartu { position: relative; }`: kartu menjadi patokan. Tanpa baris ini, lencana akan ditempatkan
   relatif ke halaman (pojok kanan atas layar), bukan kartu.
2. `.lencana { position: absolute; top: -10px; right: -10px; }`: 10 px di atas dan di kanan pojok kartu,
   sehingga lencana sedikit keluar dari kartu.
3. `border-radius: 999px`: sudut membulat penuh, membentuk pil.

### Hasilnya (dari percobaan)

Lencana merah "Baru" menempel di pojok kanan atas kartu dan menonjol keluar. Diukur dari garis luar kartu,
lencana keluar 9 px, bukan 10: posisi `absolute` dihitung dari tepi **dalam** garis induknya, dan garis
kartu tebalnya 1 px. Judul tidak bergeser karena lencana sudah tidak mengambil ruang di alur.

## 11.3 `sticky` dan `fixed`

Kode: `contoh/02-sticky-fixed.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sticky dan Fixed</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; }

    .atas {
      position: sticky;        /* menempel saat mencapai top: 0 */
      top: 0;
      padding: 16px;
      background-color: #1e3a8a;
      color: white;
    }

    .ke-atas {
      position: fixed;         /* selalu di posisi layar yang sama */
      right: 16px;
      bottom: 16px;
      padding: 12px 16px;
      background-color: #f59e0b;
      color: #1e293b;
    }
  </style>
</head>
<body>
  <header class="atas">Header sticky</header>
  <main>
    <p>Gulir halaman ini ke bawah.</p>
    <p style="height: 1500px;">(ruang kosong supaya halaman panjang)</p>
  </main>
  <a class="ke-atas" href="#">Ke atas</a>
</body>
</html>
```

### Hasilnya (dari percobaan)

Saat halaman digulir 800 px:

- Header berada di posisi 0 dari atas layar: menempel. Sebelum digulir, header juga di atas dan **mengambil
  ruang** (paragraf mulai di bawahnya), karena sticky masih di alur.
- Tombol "Ke atas" tetap di pojok kanan bawah layar, di mana pun posisi gulir.

`sticky` hanya bekerja kalau `top` (atau sisi lain) diisi, dan berhenti menempel saat induknya habis
tergulir.

## 11.4 Siapa di atas: `z-index`

Kode: `contoh/03-z-index.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>z-index</title>
  <style>
    .kotak {
      position: absolute;
      width: 160px;
      height: 100px;
      padding: 8px;
      color: white;
    }

    .merah { top: 20px;  left: 20px;  background-color: #dc2626; z-index: 1; }
    .biru  { top: 50px;  left: 80px;  background-color: #1d4ed8; z-index: 3; }
    .hijau { top: 80px;  left: 140px; background-color: #16a34a; z-index: 2; }
  </style>
</head>
<body>
  <div class="kotak merah">merah (z-index: 1)</div>
  <div class="kotak biru">biru (z-index: 3)</div>
  <div class="kotak hijau">hijau (z-index: 2)</div>
</body>
</html>
```

Elemen yang ber-`position` (selain static) bisa saling menimpa. `z-index` yang lebih besar berada di atas.
Tanpa `z-index`, yang ditulis belakangan di HTML berada di atas.

### Hasilnya

Biru paling atas, lalu hijau, lalu merah, walaupun hijau ditulis paling akhir.

Jebakan: `z-index` hanya dibandingkan di dalam kelompok yang sama (*stacking context*). Elemen dengan
`z-index: 9999` di dalam induk yang `z-index: 1` tetap bisa kalah dengan elemen lain yang `z-index: 2`.
Kalau `z-index` "tidak bekerja", periksa induknya di DevTools.

## Kesalahan umum

- `absolute` tanpa induk `relative`, sehingga elemen terbang ke pojok halaman.
- Memakai `absolute` untuk menyusun tata letak biasa. Hasilnya rusak saat isi atau lebar layar berubah.
  Pakai flexbox/grid.
- `sticky` tanpa `top`.
- Menaikkan `z-index` ke angka raksasa tanpa memahami stacking context.
- Elemen `fixed` di HP menutupi isi atau tombol penting.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-relative-absolute.html`. Lalu hapus `position: relative` dari `.kartu` dan perhatikan ke mana lencana pergi.

**Selesai kalau:**
- [ ] Kamu bisa menjelaskan kenapa lencana pindah.

### Level 1: Kartu dengan ikon hapus

File: [`latihan/01-ikon.html`](latihan/01-ikon.html)

Buat kartu catatan dengan tombol "×" (beri `aria-label="Hapus catatan"`) di pojok kanan atas, 8px dari tepi kartu. Teks catatan tidak boleh tertutup tombol (beri padding kanan pada kartu).

**Selesai kalau:**
- [ ] Tombol tetap di pojok saat teks catatan panjang.
- [ ] Tombol punya `aria-label`.

### Level 2: Tabel dengan judul menempel

File: [`latihan/02-tabel-sticky.html`](latihan/02-tabel-sticky.html)

Buat tabel 40 baris peminjaman buku. Saat digulir, baris judul (`thead th`) tetap terlihat di atas. Tambahkan tombol "Ke atas" yang selalu di pojok kanan bawah.

**Selesai kalau:**
- [ ] Judul kolom terlihat saat digulir sampai baris terakhir.
- [ ] Tombol tidak menutupi isi tabel di 375px.

### Level 3: Dropdown tanpa JavaScript

File: [`latihan/03-dropdown.html`](latihan/03-dropdown.html)

Buat navbar dengan menu "Koleksi" yang memunculkan submenu di bawahnya saat kursor di atasnya **atau** saat salah satu tautannya mendapat fokus keyboard. Cari sendiri `:hover` dan `:focus-within` di MDN. Submenu tidak boleh mendorong isi halaman ke bawah.

**Selesai kalau:**
- [ ] Submenu muncul dengan mouse dan dengan Tab.
- [ ] Isi halaman tidak bergeser saat submenu muncul.
- [ ] Tulis di `jawaban.md` kenapa dropdown hanya-hover bermasalah di HP.

## Ringkasan

- `relative` di induk + `absolute` di anak untuk menempatkan di pojok.
- `fixed` terhadap jendela, `sticky` menempel saat batasnya tercapai.
- `z-index` mengatur tumpukan, dalam satu stacking context.
- Untuk tata letak biasa, tetap pakai flexbox dan grid.

Berikutnya: [Bab 12. Pseudo-class, transisi, dan animasi](../bab-12-pseudo-transisi-animasi/materi.md)
