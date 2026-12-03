# Bab 6. Box Model

> Prasyarat: [Bab 5](../bab-05-teks-dan-font/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Di mata browser, **setiap elemen adalah kotak**. Bab ini paling penting di CSS: hampir semua masalah
"kenapa ukurannya begini" dan "kenapa jaraknya begitu" dijawab di sini.

## 6.1 Empat lapis kotak

```
┌────────────────────────── margin ──────────────────────────┐
│  ┌─────────────────────── border ──────────────────────┐   │
│  │  ┌─────────────────── padding ──────────────────┐   │   │
│  │  │                                              │   │   │
│  │  │                content (isi)                 │   │   │
│  │  │                                              │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

| Lapis | Arti | Ikut berwarna latar? |
|---|---|---|
| **content** | Isi: teks, gambar. `width`/`height` mengatur bagian ini (bawaan). | ya |
| **padding** | Jarak **di dalam** garis, antara isi dan garis | ya |
| **border** | Garis tepi | warna garis sendiri |
| **margin** | Jarak **di luar** garis, ke elemen lain | tidak, selalu transparan |

Kode: `contoh/01-box-model.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Box Model</title>
  <style>
    .kotak {
      width: 200px;
      padding: 20px;
      border: 5px solid #1d4ed8;
      margin: 30px;
      background-color: #dbeafe;
    }
  </style>
</head>
<body>
  <div class="kotak">Isi kotak</div>
  <p>Paragraf setelah kotak.</p>
</body>
</html>
```

### Penjelasan kode

- `width: 200px`: lebar **isi** saja.
- `padding: 20px`: 20 px di keempat sisi, di dalam garis.
- `border: 5px solid #1d4ed8`: tebal, gaya (`solid`, `dashed`, `dotted`), warna.
- `margin: 30px`: 30 px di keempat sisi, di luar garis.

Penulisan singkat untuk `margin` dan `padding`:

| Penulisan | Arti |
|---|---|
| `margin: 30px` | keempat sisi |
| `margin: 10px 20px` | atas-bawah 10, kiri-kanan 20 |
| `margin: 10px 20px 30px 40px` | atas, kanan, bawah, kiri (searah jarum jam) |
| `margin-top: 10px` | satu sisi saja |

### Hasilnya (dari percobaan)

Lebar kotak yang terlihat (dari garis kiri ke garis kanan) **250 px**, bukan 200:

```
200 (isi) + 20 + 20 (padding) + 5 + 5 (border) = 250
```

Buka DevTools → Computed: di bagian atas ada gambar box model dengan angka setiap lapis. Arahkan kursor ke
elemen di halaman: margin diwarnai oranye, padding hijau, isi biru.

## 6.2 `box-sizing: border-box`

Kode: `contoh/02-box-sizing.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Box Sizing</title>
  <style>
    .kotak {
      width: 200px;
      padding: 20px;
      border: 5px solid #1d4ed8;
      margin-bottom: 10px;
      background-color: #dbeafe;
    }

    .content-box { box-sizing: content-box; } /* bawaan browser */
    .border-box { box-sizing: border-box; }
  </style>
</head>
<body>
  <div class="kotak content-box">content-box</div>
  <div class="kotak border-box">border-box</div>
</body>
</html>
```

### Hasilnya (dari percobaan)

| Kotak | Lebar terlihat |
|---|---|
| `content-box` (bawaan) | 250 px: padding dan border **ditambahkan** ke width |
| `border-box` | 200 px: padding dan border **dimasukkan ke dalam** width, isinya yang menyusut menjadi 150 px |

`border-box` jauh lebih mudah dihitung: "kotak ini 200 px" ya 200 px. Hampir semua proyek memasang ini di
baris pertama CSS-nya:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

`*` artinya semua elemen. Mulai bab ini, pakai aturan ini di setiap latihan.

## 6.3 Margin yang "menyatu"

Kode: `contoh/03-margin-collapse.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Margin Collapse</title>
  <style>
    p {
      background-color: #fef3c7;
      margin: 0;
    }

    .atas { margin-bottom: 30px; }
    .bawah { margin-top: 20px; }
  </style>
</head>
<body>
  <p class="atas">margin-bottom 30px</p>
  <p class="bawah">margin-top 20px</p>
</body>
</html>
```

### Hasilnya (dari percobaan)

Jarak antara kedua paragraf **30 px**, bukan 50. Margin atas dan bawah dua elemen block yang bersebelahan
**menyatu** (*margin collapse*), dan yang dipakai adalah yang terbesar. Ini hanya terjadi pada margin
vertikal, tidak pada margin kiri-kanan, dan tidak di dalam flexbox atau grid (bab 8–9).

Kebiasaan yang menghindari kebingungan: beri jarak ke satu arah saja, misalnya hanya `margin-bottom`.

## 6.4 Menengahkan dengan `margin: auto`

Kode: `contoh/04-tengah.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Menengahkan dengan margin auto</title>
  <style>
    .wadah {
      max-width: 600px;
      margin: 0 auto;      /* atas-bawah 0, kiri-kanan otomatis */
      padding: 0 16px;
      background-color: #f1f5f9;
    }
  </style>
</head>
<body>
  <main class="wadah">
    <h1>Konten di tengah</h1>
    <p>Wadah ini lebarnya maksimal 600px dan selalu berada di tengah jendela.</p>
  </main>
</body>
</html>
```

- `max-width: 600px`: lebar maksimal 600, tapi boleh lebih sempit kalau jendela kecil. (Bedanya dengan
  `width: 600px`: yang itu memaksa 600 dan membuat scroll menyamping di HP.)
- `margin: 0 auto`: sisa ruang kiri dan kanan dibagi rata, jadi kotak berada di tengah. Hanya bekerja untuk
  elemen block yang lebarnya lebih kecil dari induknya.

### Hasilnya (dari percobaan, jendela 1000 piksel)

Wadah selebar **632 px** dengan jarak 184 px di kiri dan kanan jendela. Kenapa bukan 600? Contoh ini belum
memakai `border-box`, jadi padding 16 px kiri-kanan ditambahkan ke `max-width` (bagian 6.2). Di jendela 400
piksel, wadah menyusut mengikuti jendela tanpa scroll menyamping.

## Kesalahan umum

- Menghitung lebar tanpa padding dan border, lalu heran kotak keluar dari wadahnya. Pasang `border-box`.
- Memakai `width` tetap untuk wadah utama, sehingga rusak di HP. Pakai `max-width`.
- Bingung kenapa jarak tidak menjumlah: itu margin collapse.
- Memakai margin untuk memberi jarak antara teks dan garisnya sendiri. Itu tugas padding.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-box-model.html`. Lalu buka DevTools → Computed dan cocokkan angka di gambar box model dengan kode.

**Selesai kalau:**
- [ ] Lebar terlihat 250 px, sesuai perhitungan di materi.

### Level 1: Hitung dulu

Tidak ada kode, jawab di `latihan/jawaban.md`.

Tanpa menjalankan, hitung lebar terlihat (garis kiri ke garis kanan) setiap kotak. Tulis di `latihan/jawaban.md`.

```css
.a { width: 300px; padding: 10px; border: 2px solid; }
.b { width: 300px; padding: 10px 30px; border: 2px solid; box-sizing: border-box; }
.c { width: 50%; padding: 20px; border: 1px solid; } /* induk 800px, content-box */
```

Lalu buat ketiganya dan buktikan dengan DevTools.

**Selesai kalau:**
- [ ] Ketiga hitungan benar.

### Level 2: Kartu buku

File: [`latihan/02-kartu.html`](latihan/02-kartu.html)

Buat tiga kartu buku bertumpuk. Setiap kartu: lebar maksimal 400px, di tengah halaman, padding 16px, garis 1px abu-abu, sudut membulat 8px (`border-radius`), jarak antarkartu 16px. Pasang `border-box` untuk semua elemen.

**Selesai kalau:**
- [ ] Kartu di tengah dan tidak keluar dari layar di lebar 360px.
- [ ] Jarak antarkartu persis 16px.

### Level 3: Perbaiki layout yang meluber

File: [`latihan/03-meluber.html`](latihan/03-meluber.html)

Di file ini, dua kolom seharusnya berdampingan dalam wadah 600px, tapi kolom kedua turun ke bawah dan wadahnya meluber. Temukan penyebabnya dengan DevTools, perbaiki dengan **satu** baris CSS, lalu jelaskan hitungannya di `jawaban.md`.

**Selesai kalau:**
- [ ] Kedua kolom berdampingan dalam wadah 600px.
- [ ] Penjelasan hitungan sebelum dan sesudah benar.

## Ringkasan

- Setiap elemen adalah kotak: content, padding, border, margin.
- `box-sizing: border-box` untuk semua elemen supaya `width` adalah lebar sebenarnya.
- Margin vertikal yang bersebelahan menyatu, yang terbesar menang.
- `max-width` + `margin: 0 auto` untuk wadah di tengah.

Berikutnya: [Bab 7. Display dan overflow](../bab-07-display-dan-overflow/materi.md)
