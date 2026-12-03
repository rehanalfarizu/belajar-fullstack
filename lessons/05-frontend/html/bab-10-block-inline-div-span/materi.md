# Bab 10. Block, Inline, Div, Span, Id, dan Class

> Prasyarat: [Bab 9](../bab-09-tabel/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Bab ini jembatan ke CSS. Kamu belum belajar CSS, tapi perlu tahu bagaimana browser menata elemen dan
bagaimana menandai elemen supaya nanti bisa diatur tampilannya.

## 10.1 Block dan inline

Kode: `contoh/01-block-inline.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Block dan Inline</title>
  <style>
    /* garis tepi supaya ukuran tiap elemen terlihat */
    p, h2, a, strong, span, div { outline: 1px solid red; }
  </style>
</head>
<body>
  <h2>Heading adalah block</h2>
  <p>Paragraf juga block, lebarnya penuh dari kiri ke kanan.</p>
  <p>Di dalam paragraf ada <a href="#">tautan</a>, <strong>teks tebal</strong>, dan <span>span</span>. Ketiganya inline.</p>
  <div>Div adalah block.</div>
  <span>Span pertama</span> <span>dan span kedua berada di baris yang sama.</span>
</body>
</html>
```

### Penjelasan kode

Baris `<style>` memberi garis merah di sekeliling setiap elemen supaya ukurannya terlihat. Hanya alat
bantu, bukan bagian materi.

Setiap elemen HTML punya cara tampil bawaan:

| Jenis | Perilaku | Contoh elemen |
|---|---|---|
| **Block** | Selalu mulai di baris baru, lebarnya penuh dari kiri ke kanan | `h1`–`h6`, `p`, `div`, `ul`, `ol`, `li`, `table`, `form`, `header`, `section` |
| **Inline** | Mengalir di dalam baris, lebarnya sebesar isinya | `a`, `strong`, `em`, `span`, `img`, `code`, `label`, `input` |

### Hasilnya (dari percobaan)

- Garis merah di sekitar `h2`, `p`, dan `div` membentang penuh sampai kanan layar, walaupun teksnya
  pendek.
- Garis di sekitar `a`, `strong`, dan `span` hanya membungkus teksnya, dan ketiganya tetap di baris yang
  sama.
- Dua `span` di akhir berada di baris yang sama.

### Aturan penting

- Elemen inline sebaiknya berada **di dalam** elemen block, bukan sebaliknya. `<span><p>...</p></span>`
  tidak valid.
- `p` tidak boleh berisi elemen block lain. Kalau menulis `<p><div>...</div></p>`, browser menutup `p`
  secara otomatis sebelum `div`, dan hasilnya berbeda dari yang kamu kira.

Cara tampil ini bisa diubah dengan CSS (`display`). Itu dipelajari nanti.

## 10.2 Div dan span: wadah tanpa makna

Kode: `contoh/02-div-span.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Div dan Span</title>
</head>
<body>
  <div style="background-color: #f1f5f9; padding: 12px;">
    <h2>Buku Minggu Ini</h2>
    <p>Status: <span style="color: green; font-weight: bold;">Tersedia</span></p>
  </div>

  <div style="background-color: #fef2f2; padding: 12px;">
    <h2>Pengumuman</h2>
    <p>Perpustakaan <span style="color: red;">tutup</span> pada tanggal 25 Desember.</p>
  </div>
</body>
</html>
```

### Penjelasan kode

| Elemen | Jenis | Dipakai untuk |
|---|---|---|
| `<div>` | Block | Mengelompokkan beberapa elemen menjadi satu "kotak", misalnya untuk diberi warna latar bersama |
| `<span>` | Inline | Menandai sebagian teks di dalam kalimat, misalnya untuk diberi warna |

Keduanya **tidak punya makna**. Browser tidak tahu bahwa `div` pertama berisi "buku minggu ini". Karena
itu, pakai `div`/`span` hanya kalau tidak ada elemen lain yang lebih tepat. Di bab 11 ada elemen yang
punya makna: `header`, `article`, `section`, dan lainnya.

### Hasilnya

Dua kotak berwarna latar berbeda, masing-masing berisi heading dan paragraf. Kata "Tersedia" hijau tebal,
kata "tutup" merah.

## 10.3 Id, class, dan style

Kode: `contoh/03-id-class-style.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Id, Class, dan Style</title>
  <style>
    #pengumuman-utama { background-color: #fef9c3; }
    .habis { color: #b91c1c; }
  </style>
</head>
<body>
  <!-- id: unik, hanya satu di halaman -->
  <p id="pengumuman-utama">Perpustakaan buka sampai pukul 20.00 selama ujian.</p>

  <!-- class: boleh dipakai banyak elemen -->
  <ul>
    <li>Laskar Pelangi</li>
    <li class="habis">Bumi Manusia (habis)</li>
    <li class="habis">Negeri 5 Menara (habis)</li>
  </ul>

  <!-- style langsung di elemen: cepat, tapi sulit dirawat -->
  <p style="color: #1d4ed8; font-size: 20px; text-align: center;">Selamat membaca!</p>
</body>
</html>
```

### Penjelasan kode

| Atribut | Aturan | Dipakai untuk |
|---|---|---|
| `id="pengumuman-utama"` | **Unik**: hanya satu elemen per halaman dengan id itu | Target bookmark (`#pengumuman-utama`, bab 6), label form (bab 12), JavaScript |
| `class="habis"` | **Boleh berulang**: banyak elemen dengan class sama. Satu elemen boleh punya banyak class: `class="habis penting"` | Mengelompokkan elemen yang tampil sama |
| `style="..."` | Isinya CSS | Mengatur tampilan satu elemen saja |

Di bagian `<style>`:

- `#pengumuman-utama { ... }`: `#` berarti "elemen dengan id ini".
- `.habis { ... }`: `.` berarti "semua elemen dengan class ini".

Inilah alasan id dan class ada: supaya CSS dan JavaScript bisa menunjuk elemen tertentu.

### Hasilnya

Paragraf pertama berlatar kuning. Dua buku yang habis berwarna merah, karena keduanya punya class yang
sama. Kalimat terakhir biru, besar, dan rata tengah.

### Kenapa `style` di elemen sebaiknya jarang dipakai

Bayangkan 50 halaman, masing-masing dengan 10 elemen `style="color: red"`. Kalau warna ingin diganti,
kamu harus mengubah 500 tempat. Dengan class, cukup ubah satu baris CSS. Atribut `style` boleh untuk
percobaan, tapi untuk proyek, pakai class.

### Aturan nama id dan class

- Huruf kecil, kata dipisah tanda hubung: `kartu-buku`, `menu-utama`.
- Jangan diawali angka, jangan pakai spasi (spasi di `class` berarti dua class berbeda).
- Beri nama berdasarkan **arti**, bukan tampilan: `class="habis"`, bukan `class="merah"`. Kalau besok
  warnanya diganti oranye, nama `merah` jadi menyesatkan.

## Kesalahan umum

- Memakai `div` untuk semua hal, termasuk judul dan paragraf.
- Id yang sama dipakai dua kali.
- Elemen block di dalam inline, atau `div` di dalam `p`.
- Nama class berdasarkan warna atau posisi.
- Banyak atribut `style` yang sama di mana-mana.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/03-id-class-style.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Tebak block atau inline

File: [`latihan/01-block-inline.html`](latihan/01-block-inline.html)

Tanpa membuka materi, tulis di `jawaban.md` apakah elemen berikut block atau inline: `h3`, `em`, `li`, `img`, `table`, `a`, `ol`, `code`. Lalu buktikan di file ini (CSS garis merah sudah disiapkan).

**Selesai kalau:**
- [ ] Semua tebakan sudah dibuktikan di browser.

### Level 2: Kartu buku

File: [`latihan/02-kartu-buku.html`](latihan/02-kartu-buku.html)

Tiga kartu buku. Setiap kartu: `div class="kartu"` berisi judul (`h2`), penulis (`p`), dan status (`span`). Buku tersedia: `class="status tersedia"`, buku habis: `class="status habis"`. CSS sudah disiapkan.

**Selesai kalau:**
- [ ] Tidak ada atribut `style` di elemen.
- [ ] Mengubah satu baris `.habis` mengubah semua buku yang habis.

### Level 3: Temukan masalahnya

File: [`latihan/03-perbaiki.html`](latihan/03-perbaiki.html)

Ada lima masalah di kode file ini. Jalankan dulu versi aslinya dan lihat di DevTools → Elements apa yang dilakukan browser dengan `div` di dalam `p` (tulis di `jawaban.md`). Lalu perbaiki kodenya.

**Selesai kalau:**
- [ ] Lima masalah ditemukan dan diperbaiki.
- [ ] Kamu bisa menjelaskan apa yang terlihat di DevTools.

## Ringkasan

- Block: baris baru, lebar penuh. Inline: mengalir di baris, selebar isinya.
- `div` (block) dan `span` (inline) adalah wadah tanpa makna. Pakai kalau tidak ada elemen yang lebih
  tepat.
- `id` unik, `class` boleh berulang. Keduanya menjadi "pegangan" untuk CSS dan JavaScript.
- `style` di elemen untuk percobaan saja. Nama class berdasarkan arti.

Berikutnya: [Bab 11. Elemen semantik](../bab-11-semantik/materi.md)
