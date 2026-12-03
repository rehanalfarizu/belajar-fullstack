# Bab 4. Warna, Satuan, dan Variabel

> Prasyarat: [Bab 3](../bab-03-cascade-spesifisitas-pewarisan/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 4.1 Warna

Kode: `contoh/01-warna.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Warna</title>
  <style>
    .nama { color: tomato; }
    .hex { color: #1d4ed8; }
    .rgb { color: rgb(22, 163, 74); }
    .hsl { color: hsl(280, 70%, 50%); }
    .transparan { background-color: rgb(29 78 216 / 20%); }
  </style>
</head>
<body>
  <p class="nama">Nama warna: tomato</p>
  <p class="hex">Heksadesimal: #1d4ed8</p>
  <p class="rgb">RGB: rgb(22, 163, 74)</p>
  <p class="hsl">HSL: hsl(280, 70%, 50%)</p>
  <p class="transparan">Latar transparan 20%</p>
</body>
</html>
```

### Penjelasan kode

| Cara | Contoh | Keterangan |
|---|---|---|
| Nama | `tomato` | Sekitar 140 nama. Praktis untuk mencoba, jarang dipakai di proyek. |
| Heksadesimal | `#1d4ed8` | Paling umum. `#` lalu 6 digit: dua untuk merah, dua hijau, dua biru (00–ff). |
| RGB | `rgb(22, 163, 74)` | Merah, hijau, biru dari 0–255. |
| HSL | `hsl(280, 70%, 50%)` | *Hue* (0–360 derajat roda warna), *saturation*, *lightness*. Paling mudah untuk membuat variasi: ubah lightness untuk versi lebih terang atau gelap. |
| Transparan | `rgb(29 78 216 / 20%)` | Angka setelah `/` adalah tingkat ketidaktransparanan (*alpha*). |

Di DevTools, klik kotak warna kecil di samping nilai warna untuk membuka pemilih warna dan mengubah format.

### Hasilnya

Lima paragraf dengan warna berbeda. Paragraf terakhir berlatar biru sangat muda, karena biru dengan
alpha 20%.

## 4.2 Satuan ukuran

Kode: `contoh/02-satuan.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Satuan</title>
  <style>
    html { font-size: 16px; }       /* nilai bawaan browser */
    div { background-color: #e2e8f0; margin-bottom: 8px; }
    .kotak-px { width: 300px; }
    .kotak-persen { width: 50%; }   /* setengah lebar induknya */
    .kotak-vw { width: 30vw; }      /* 30% lebar jendela */
    .rem { font-size: 1.5rem; }     /* 1.5 × ukuran huruf html */
    .induk-em { font-size: 20px; }
    .em { font-size: 1.5em; }       /* 1.5 × ukuran huruf induknya */
  </style>
</head>
<body>
  <div class="kotak-px">300px</div>
  <div class="kotak-persen">50%</div>
  <div class="kotak-vw">30vw</div>
  <p class="rem">Teks 1.5rem</p>
  <div class="induk-em">
    Induk 20px
    <p class="em">Anak 1.5em</p>
  </div>
</body>
</html>
```

### Penjelasan kode

| Satuan | Relatif terhadap | Cocok untuk |
|---|---|---|
| `px` | Tetap | Garis tepi, bayangan, ukuran kecil yang tidak perlu ikut berubah |
| `%` | Ukuran **induk** | Lebar kolom |
| `vw` / `vh` | 1% lebar / tinggi **jendela** | Bagian selebar atau setinggi layar |
| `rem` | Ukuran huruf elemen `html` (bawaan 16 px) | **Ukuran huruf dan jarak.** Ikut membesar kalau pengguna memperbesar huruf di pengaturan browser. |
| `em` | Ukuran huruf elemen **itu sendiri** (atau induknya, untuk `font-size`) | Jarak yang harus sebanding dengan ukuran teks elemen itu |

### Hasilnya (dari percobaan, jendela 1000 piksel)

| Elemen | Ukuran |
|---|---|
| `.kotak-px` | lebar 300 px |
| `.kotak-persen` | lebar 492 px (50% dari lebar `body`, yang 984 px karena ada margin bawaan 8 px kiri-kanan) |
| `.kotak-vw` | lebar 300 px (30% dari 1000) |
| `.rem` | huruf 24 px (1.5 × 16) |
| `.em` | huruf 30 px (1.5 × 20, ukuran huruf induknya) |

Jebakan `em`: kalau elemen ber-`em` bersarang di dalam elemen ber-`em` lagi, ukurannya terus berlipat.
Karena itu untuk ukuran huruf, pakai `rem`.

## 4.3 Variabel CSS (*custom properties*)

Kode: `contoh/03-variabel.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Variabel CSS</title>
  <style>
    :root {
      --warna-utama: #1d4ed8;
      --warna-teks: #1e293b;
      --jarak: 16px;
    }

    body {
      color: var(--warna-teks);
    }

    h1 {
      color: var(--warna-utama);
    }

    button {
      background-color: var(--warna-utama);
      color: white;
      padding: calc(var(--jarak) / 2) var(--jarak);
    }

    /* variabel bisa ditimpa di dalam bagian tertentu */
    .gelap {
      --warna-utama: #f59e0b;
      background-color: #0f172a;
      padding: var(--jarak);
    }
  </style>
</head>
<body>
  <h1>Perpustakaan Kampus</h1>
  <p>Pinjam buku dengan kartu mahasiswa.</p>
  <button type="button">Pinjam</button>
  <section class="gelap">
    <h2>Bagian gelap</h2>
    <button type="button">Pinjam</button>
  </section>
</body>
</html>
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `:root { ... }` | `:root` adalah elemen `html`. Variabel yang ditulis di sini bisa dipakai di seluruh halaman. |
| `--warna-utama: #1d4ed8;` | Membuat variabel. Namanya **wajib** diawali dua tanda hubung. |
| `var(--warna-utama)` | Memakai nilai variabel. |
| `calc(var(--jarak) / 2)` | `calc()` menghitung: hasilnya 8px. Bisa mencampur satuan, misalnya `calc(100% - 2rem)`. |
| `.gelap { --warna-utama: #f59e0b; }` | Variabel **diwariskan** seperti `color`. Menimpanya di `.gelap` hanya berlaku di dalam bagian itu. |

### Hasilnya (dari percobaan)

Judul dan tombol pertama biru. Tombol di bagian gelap **oranye**, walaupun aturan `button` hanya ditulis
satu kali.

Kenapa variabel penting: warna utama sebuah situs bisa dipakai di puluhan tempat. Dengan variabel, ganti
satu baris di `:root`, seluruh situs ikut berubah. Ini juga dasar membuat mode gelap.

## Kesalahan umum

- Lupa `#` pada warna heksadesimal.
- Memakai `px` untuk semua ukuran huruf, sehingga halaman tidak ikut membesar saat pengguna memperbesar
  huruf.
- `em` bersarang yang membuat huruf membesar tanpa disadari.
- Menulis variabel tanpa `--`, atau memakainya tanpa `var()`.
- Spasi di `calc`: `calc(100%-2rem)` tidak valid, harus `calc(100% - 2rem)`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/03-variabel.html`. Lalu ubah `--warna-utama` di `:root` menjadi hijau dan perhatikan berapa elemen yang ikut berubah.

**Selesai kalau:**
- [ ] Judul dan tombol pertama berubah hijau, tombol di bagian gelap tetap oranye.

### Level 1: Satu warna, empat format

File: [`latihan/01-format-warna.html`](latihan/01-format-warna.html)

Buat empat kotak (`div`) dengan warna latar yang **sama** tapi ditulis dengan empat cara: nama, hex, `rgb()`, dan `hsl()`. Pakai DevTools (klik kotak warna, ganti format) untuk mencari nilai yang setara.

**Selesai kalau:**
- [ ] Keempat kotak tampil dengan warna persis sama.

### Level 2: rem atau em

File: [`latihan/02-rem-em.html`](latihan/02-rem-em.html)

Buat daftar bersarang tiga tingkat. Atur `li { font-size: 1.2em; }` dan lihat ukurannya di setiap tingkat (DevTools → Computed). Catat ketiga ukuran di `jawaban.md`. Lalu ganti ke `1.2rem` dan catat lagi. Jelaskan bedanya.

**Selesai kalau:**
- [ ] Enam angka tercatat.
- [ ] Penjelasan beda `em` dan `rem` benar.

### Level 3: Tema dengan variabel

File: [`latihan/03-tema.html`](latihan/03-tema.html)

Buat kartu profil (nama, peran, dua paragraf, satu tombol). Semua warna dan jarak **wajib** lewat variabel di `:root` (minimal: warna utama, warna latar, warna teks, jarak). Lalu buat class `.tema-gelap` yang hanya menimpa variabel, dan pasang di `body` untuk mengganti tema.

**Selesai kalau:**
- [ ] Tidak ada nilai warna langsung di luar `:root` dan `.tema-gelap`.
- [ ] Menambah/menghapus `class="tema-gelap"` di `body` mengganti seluruh tema.

## Ringkasan

- Warna: nama, hex, `rgb()`, `hsl()`, dan alpha dengan `/`.
- Satuan: `px` tetap, `%` dari induk, `vw`/`vh` dari jendela, `rem` dari `html`, `em` dari elemen itu.
  Ukuran huruf pakai `rem`.
- Variabel: `--nama` di `:root`, dipakai dengan `var()`, bisa ditimpa per bagian.

Berikutnya: [Bab 5. Teks dan font](../bab-05-teks-dan-font/materi.md)
