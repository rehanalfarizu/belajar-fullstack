# Bab 5. Daftar (List)

> Prasyarat: [Bab 4](../bab-04-format-teks-entity-emoji/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 5.1 Daftar tanpa urutan dan daftar bernomor

Daftar ada di mana-mana: menu navigasi, langkah-langkah, daftar fitur, daftar belanja.

Kode: `contoh/01-ul-ol.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Daftar</title>
</head>
<body>
  <h2>Yang perlu dibawa</h2>
  <ul>
    <li>Kartu tanda mahasiswa</li>
    <li>Buku yang akan dikembalikan</li>
    <li>Uang denda (kalau ada)</li>
  </ul>

  <h2>Langkah meminjam</h2>
  <ol>
    <li>Cari buku di katalog</li>
    <li>Ambil buku dari rak</li>
    <li>Scan di mesin peminjaman</li>
  </ol>
</body>
</html>
```

### Penjelasan kode

| Tag | Kepanjangan | Arti |
|---|---|---|
| `<ul>` | *unordered list* | Daftar yang **urutannya tidak penting**. Ditampilkan dengan titik (bullet). |
| `<ol>` | *ordered list* | Daftar yang **urutannya penting**. Ditampilkan dengan nomor. |
| `<li>` | *list item* | Satu butir daftar. Hanya boleh berada langsung di dalam `ul` atau `ol`. |

Cara memilih: kalau urutan butir ditukar, apakah artinya berubah? "Yang perlu dibawa" boleh ditukar,
jadi `ul`. "Langkah meminjam" tidak boleh (tidak mungkin scan buku sebelum mengambilnya), jadi `ol`.

### Hasilnya

Daftar pertama tampil dengan titik, daftar kedua dengan nomor 1, 2, 3. Nomor dibuat **otomatis** oleh
browser. Kalau kamu menambah butir di tengah, nomor setelahnya ikut bergeser. Jangan pernah menulis
nomor sendiri di dalam `li`.

## 5.2 Mengatur penomoran

Kode: `contoh/02-ol-atribut.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Atribut Ordered List</title>
</head>
<body>
  <h3>type="A"</h3>
  <ol type="A">
    <li>Pilihan pertama</li>
    <li>Pilihan kedua</li>
  </ol>

  <h3>type="i"</h3>
  <ol type="i">
    <li>Bab satu</li>
    <li>Bab dua</li>
    <li>Bab tiga</li>
  </ol>

  <h3>start="4"</h3>
  <ol start="4">
    <li>Langkah keempat</li>
    <li>Langkah kelima</li>
  </ol>

  <h3>reversed</h3>
  <ol reversed>
    <li>Tiga</li>
    <li>Dua</li>
    <li>Satu</li>
  </ol>
</body>
</html>
```

### Penjelasan kode

| Atribut | Contoh | Hasil (dari percobaan) |
|---|---|---|
| `type="A"` | Pilihan ganda | A, B |
| `type="a"` | | a, b |
| `type="I"` / `type="i"` | Bab buku | I, II, III / i, ii, iii |
| `start="4"` | Lanjutan daftar sebelumnya | 4, 5 |
| `reversed` | Hitung mundur, peringkat | 3, 2, 1 |

`reversed` adalah **atribut boolean**: cukup ditulis namanya, tanpa nilai. Ada berarti aktif, tidak ada
berarti tidak aktif. Kamu akan bertemu atribut boolean lain nanti: `controls`, `required`, `checked`.

Atribut ini hanya untuk `ol`. Untuk mengubah bentuk titik pada `ul` (kotak, lingkaran), pakai CSS.

## 5.3 Daftar bersarang dan daftar definisi

Kode: `contoh/03-bersarang-dan-dl.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>List Bersarang dan Description List</title>
</head>
<body>
  <h2>Koleksi</h2>
  <ul>
    <li>Fiksi
      <ul>
        <li>Novel</li>
        <li>Komik</li>
      </ul>
    </li>
    <li>Nonfiksi
      <ul>
        <li>Pemrograman</li>
        <li>Sejarah</li>
      </ul>
    </li>
  </ul>

  <h2>Istilah</h2>
  <dl>
    <dt>Jatuh tempo</dt>
    <dd>Tanggal terakhir buku harus dikembalikan.</dd>
    <dt>Denda</dt>
    <dd>Rp1.000 per hari keterlambatan.</dd>
  </dl>
</body>
</html>
```

### Penjelasan kode

**Daftar bersarang**: `ul` kedua ditaruh **di dalam `li`**, setelah teks "Fiksi", sebelum `</li>`.

```html
<li>Fiksi
  <ul> ... </ul>
</li>
```

Kesalahan yang sangat sering: menaruh `<ul>` langsung di dalam `<ul>`, di antara dua `li`. Itu tidak
valid, karena isi `ul` hanya boleh `li`.

**Daftar definisi** (`dl`) dipakai untuk pasangan istilah dan penjelasan, seperti glosarium atau FAQ:

| Tag | Arti |
|---|---|
| `<dl>` | *description list*: pembungkus |
| `<dt>` | *description term*: istilahnya |
| `<dd>` | *description details*: penjelasannya, tampil menjorok ke dalam |

### Hasilnya

"Novel" dan "Komik" tampil menjorok di bawah "Fiksi" dengan bentuk titik yang berbeda (browser
membedakan tingkatnya). Di bagian istilah, penjelasan tampil menjorok di bawah istilahnya.

## Kesalahan umum

- Menulis nomor sendiri: `<li>1. Cari buku</li>`.
- `li` di luar `ul`/`ol`, atau teks/tag lain langsung di dalam `ul` (di luar `li`).
- Daftar bersarang ditaruh di antara `li`, bukan di dalam `li`.
- Memakai `ul` hanya untuk membuat teks menjorok.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/01-ul-ol.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Dua daftar

File: [`latihan/01-daftar-saya.html`](latihan/01-daftar-saya.html)

`ul` berisi lima aplikasi yang paling sering kamu pakai, dan `ol` berisi langkah membuat mi instan.

**Selesai kalau:**
- [ ] Tidak ada nomor yang kamu ketik sendiri.
- [ ] Kamu bisa menjelaskan kenapa memilih `ul` dan `ol`.

### Level 2: Soal ujian

File: [`latihan/02-soal.html`](latihan/02-soal.html)

Tiga soal pilihan ganda dinomori dengan `ol`. Di dalam setiap soal ada pilihan A–D dengan `ol type="A"` bersarang. Di bawahnya, bagian "Soal lanjutan" yang nomornya dimulai dari 4.

**Selesai kalau:**
- [ ] Pilihan tampil A, B, C, D di bawah setiap soal.
- [ ] Soal lanjutan mulai dari 4 tanpa mengetik angka.
- [ ] `npx html-validate` bersih.

### Level 3: Kurikulum dan glosarium

File: [`latihan/03-kurikulum.html`](latihan/03-kurikulum.html)

1. Struktur tiga tingkat: semester (`ol`) → mata kuliah (`ul`) → topik (`ul`). Minimal 2 semester × 2 mata kuliah × 2 topik.
2. Glosarium (`dl`) lima istilah dari bab 1–5 dengan kata-katamu sendiri.
3. Daftar lagu favorit yang tampil terbalik dengan `reversed`.

**Selesai kalau:**
- [ ] Struktur tampil benar.
- [ ] Validator bersih.

## Ringkasan

- `ul` = urutan tidak penting, `ol` = urutan penting, `li` = butirnya.
- `type`, `start`, `reversed` mengatur penomoran `ol`.
- Daftar bersarang ditaruh di dalam `li`.
- `dl`/`dt`/`dd` untuk pasangan istilah dan penjelasan.

Berikutnya: [Bab 6. Tautan](../bab-06-tautan/materi.md)
