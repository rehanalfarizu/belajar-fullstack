# Bab 9. Tabel

> Prasyarat: [Bab 8](../bab-08-video-audio-iframe/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Tabel dipakai untuk **data berbentuk baris dan kolom**: jadwal, nilai, daftar harga, laporan. Tabel
**bukan** untuk mengatur tata letak halaman. Itu tugas CSS.

Semua contoh di bab ini memakai CSS kecil di `head` supaya garis tabel terlihat:

```html
<style>
  table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
</style>
```

Tanpa CSS ini, tabel tampil tanpa garis. Tidak perlu dipahami sekarang, cukup salin ke latihanmu.
Kamu mungkin melihat `<table border="1">` di tutorial lama. Atribut itu sudah usang di HTML5.

## 9.1 Tabel dasar

Kode: `contoh/01-tabel-dasar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tabel Dasar</title>
  <style>
    table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
  </style>
</head>
<body>
  <table>
    <tr>
      <th scope="col">Judul</th>
      <th scope="col">Penulis</th>
      <th scope="col">Stok</th>
    </tr>
    <tr>
      <td>Laskar Pelangi</td>
      <td>Andrea Hirata</td>
      <td>3</td>
    </tr>
    <tr>
      <td>Bumi Manusia</td>
      <td>Pramoedya Ananta Toer</td>
      <td>0</td>
    </tr>
  </table>
</body>
</html>
```

### Penjelasan kode

| Tag | Kepanjangan | Arti |
|---|---|---|
| `<table>` | | Pembungkus tabel |
| `<tr>` | *table row* | Satu **baris** |
| `<th>` | *table header* | Sel **judul**: tampil tebal dan rata tengah |
| `<td>` | *table data* | Sel **isi** biasa |

Tabel dibangun **baris demi baris**: buka `tr`, isi sel-selnya dari kiri ke kanan, tutup `tr`, lalu
baris berikutnya. Tidak ada tag untuk "kolom". Kolom terbentuk dari sel ke-1, ke-2, ke-3 di setiap baris.

**`scope="col"`** pada `th` memberi tahu bahwa sel judul ini berlaku untuk **kolom** di bawahnya.
Pembaca layar memakainya untuk membacakan "Stok: 3", bukan hanya "3".

### Hasilnya

Tabel 3 kolom × 3 baris dengan garis. Baris pertama tebal dan rata tengah.

## 9.2 Struktur lengkap tabel

Kode: `contoh/02-struktur-tabel.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Struktur Tabel</title>
  <style>
    table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
  </style>
</head>
<body>
  <table>
    <caption>Denda bulan November 2026</caption>
    <thead>
      <tr>
        <th scope="col">Anggota</th>
        <th scope="col">Hari terlambat</th>
        <th scope="col">Denda (Rp)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Sari</th>
        <td>2</td>
        <td>2.000</td>
      </tr>
      <tr>
        <th scope="row">Dodi</th>
        <td>5</td>
        <td>5.000</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Total</th>
        <td>7</td>
        <td>7.000</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>
```

### Penjelasan kode

| Tag | Arti |
|---|---|
| `<caption>` | Judul tabel, tampil di atas tabel. Harus menjadi isi pertama `table`. |
| `<thead>` | Kelompok baris judul. |
| `<tbody>` | Kelompok baris isi. |
| `<tfoot>` | Kelompok baris penutup, misalnya total. |
| `<th scope="row">` | Sel judul untuk **baris** ("Sari" adalah judul baris yang berisi data Sari). |

`thead`, `tbody`, dan `tfoot` tidak mengubah tampilan, tapi memberi makna dan memudahkan CSS. Saat
tabel panjang dicetak, browser bisa mengulang `thead` di setiap halaman.

### Hasilnya

Caption tampil di atas. Kolom pertama setiap baris tebal karena memakai `th`.

Hal yang mengejutkan: kalau kamu **tidak** menulis `tbody` (seperti di 9.1), browser tetap membuatnya
sendiri. Dalam percobaan, tabel di 9.1 diperiksa lewat DevTools → Elements dan ternyata berisi satu
`tbody`. Inilah sebabnya struktur di DevTools kadang berbeda dengan kode yang kamu tulis.

## 9.3 Menggabungkan sel: `colspan` dan `rowspan`

Kode: `contoh/03-colspan-rowspan.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Colspan dan Rowspan</title>
  <style>
    table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
  </style>
</head>
<body>
  <table>
    <caption>Jadwal piket perpustakaan</caption>
    <tr>
      <th scope="col">Hari</th>
      <th scope="col">Pagi</th>
      <th scope="col">Siang</th>
    </tr>
    <tr>
      <th scope="row">Senin</th>
      <!-- satu sel selebar dua kolom -->
      <td colspan="2">Sari (seharian)</td>
    </tr>
    <tr>
      <th scope="row">Selasa</th>
      <td>Dodi</td>
      <!-- satu sel setinggi dua baris -->
      <td rowspan="2">Rina</td>
    </tr>
    <tr>
      <th scope="row">Rabu</th>
      <td>Budi</td>
      <!-- kolom Siang hari Rabu sudah diisi rowspan dari atas -->
    </tr>
  </table>
</body>
</html>
```

### Penjelasan kode

- `colspan="2"`: sel ini **melebar** selama 2 kolom. Di baris Senin hanya ada 2 sel di kode (`th` +
  satu `td`), padahal tabel punya 3 kolom.
- `rowspan="2"`: sel ini **memanjang ke bawah** selama 2 baris. Sel "Rina" di baris Selasa juga mengisi
  kolom Siang baris Rabu.
- Karena itu baris Rabu hanya punya 2 sel di kode. Kalau kamu menulis 3 sel, tabel menjadi berantakan
  (ada sel yang menonjol keluar).

### Hasilnya (dari percobaan)

Jumlah sel yang ditulis per baris: 3, 2, 3, 2. Tapi semua baris tampil penuh 3 kolom:

```
┌────────┬────────┬────────┐
│ Hari   │ Pagi   │ Siang  │
├────────┼────────┴────────┤
│ Senin  │ Sari (seharian) │
├────────┼────────┬────────┤
│ Selasa │ Dodi   │        │
├────────┼────────┤  Rina  │
│ Rabu   │ Budi   │        │
└────────┴────────┴────────┘
```

**Tips:** gambar tabelnya di kertas dulu, beri nomor setiap kotak, lalu tulis kodenya baris demi baris.
Setiap baris harus berjumlah sama kalau colspan dan sel yang "terpakai" rowspan dari atas ikut dihitung.

## 9.4 Mengatur kolom: `colgroup`

Kode: `contoh/04-colgroup.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Colgroup</title>
  <style>
    table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
  </style>
</head>
<body>
  <table>
    <colgroup>
      <col style="background-color: #e0f2fe;">
      <col span="2" style="background-color: #fef9c3;">
    </colgroup>
    <tr>
      <th scope="col">Judul</th>
      <th scope="col">Stok</th>
      <th scope="col">Dipinjam</th>
    </tr>
    <tr>
      <td>Laskar Pelangi</td>
      <td>3</td>
      <td>5</td>
    </tr>
  </table>
</body>
</html>
```

### Penjelasan kode

- `<colgroup>`: ditaruh di awal `table` (setelah `caption` kalau ada). Berisi pengaturan per kolom.
- `<col style="...">`: berlaku untuk kolom pertama.
- `<col span="2" style="...">`: berlaku untuk dua kolom berikutnya sekaligus.

Hanya sedikit gaya yang bisa dipakai lewat `col` (terutama warna latar dan lebar). Kebanyakan pengaturan
kolom nanti dilakukan dengan CSS.

### Hasilnya

Kolom "Judul" berlatar biru muda, kolom "Stok" dan "Dipinjam" berlatar kuning muda.

## Kesalahan umum

- Memakai tabel untuk tata letak halaman.
- Jumlah sel per baris tidak konsisten setelah memakai colspan/rowspan.
- `th` tanpa `scope`, atau semua judul ditulis dengan `td` yang ditebalkan.
- Teks atau tag lain langsung di dalam `tr` (di luar `td`/`th`). Browser memindahkannya ke luar tabel.
- Memakai `border="1"`, `bgcolor`, `align`. Semuanya atribut usang. Pakai CSS.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/03-colspan-rowspan.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Daftar nilai

File: [`latihan/01-nilai.html`](latihan/01-nilai.html)

Tabel nilai lima mata kuliah semester lalu: kolom Mata Kuliah, SKS, Nilai.

**Selesai kalau:**
- [ ] Baris judul memakai `th scope="col"`.
- [ ] Tabel punya `caption`.

### Level 2: Tabel lengkap dengan total

File: [`latihan/02-nilai-lengkap.html`](latihan/02-nilai-lengkap.html)

Kembangkan Level 1: `thead`/`tbody`/`tfoot`, nama mata kuliah memakai `th scope="row"`, `tfoot` berisi total SKS, dan kolom pertama berwarna latar berbeda dengan `colgroup`.

**Selesai kalau:**
- [ ] Total SKS benar.
- [ ] Validator bersih.

### Level 3: Jadwal kuliah

File: [`latihan/03-jadwal.html`](latihan/03-jadwal.html)

Buat tabel yang tampil **persis** seperti ini (isi boleh diganti jadwalmu):

```
┌──────────────┬────────────────┬────────────────┬────────────────┐
│ Jam          │ Senin          │ Selasa         │ Rabu           │
├──────────────┼────────────────┼────────────────┼────────────────┤
│ 07.00–08.40  │ Pemrograman    │ Basis Data     │                │
├──────────────┤ Web            ├────────────────┤ Praktikum      │
│ 08.50–10.30  │ (2 jam)        │ Statistika     │ Jaringan       │
├──────────────┼────────────────┴────────────────┤ (3 jam)        │
│ 10.40–12.20  │ Seminar (gabungan)              │                │
├──────────────┼─────────────────────────────────┴────────────────┤
│ 12.20–13.00  │ ISTIRAHAT                                        │
└──────────────┴──────────────────────────────────────────────────┘
```

Gambar dulu di kertas. Tulis di `jawaban.md` berapa sel yang ditulis di setiap baris dan kenapa.

**Selesai kalau:**
- [ ] Tampilan cocok.
- [ ] Kamu bisa menjelaskan jumlah sel per baris.

## Ringkasan

- `table` → `tr` (baris) → `th` (judul) / `td` (isi).
- `caption`, `thead`, `tbody`, `tfoot` untuk struktur. `scope="col"`/`"row"` untuk aksesibilitas.
- `colspan` melebar ke kanan, `rowspan` memanjang ke bawah. Sel yang tertutup tidak ditulis lagi.
- `colgroup`/`col` untuk mengatur kolom. Garis dan warna dengan CSS, bukan atribut usang.

Berikutnya: [Bab 10. Block, inline, div, dan span](../bab-10-block-inline-div-span/materi.md)
