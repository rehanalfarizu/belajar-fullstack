# Bab 8. Video, Audio, dan Iframe

> Prasyarat: [Bab 7](../bab-07-gambar/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 8.1 Video

Kode: `contoh/01-video.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Video</title>
</head>
<body>
  <h1>Video Tur Perpustakaan</h1>
  <video width="320" height="180" controls poster="media/poster.png">
    <!-- browser memakai source pertama yang formatnya dia dukung -->
    <source src="media/video-contoh.webm" type="video/webm">
    <source src="media/video-contoh.mp4" type="video/mp4">
    Browser kamu tidak mendukung video.
  </video>

  <h2>Putar otomatis (wajib muted)</h2>
  <video width="320" height="180" autoplay muted loop playsinline>
    <source src="media/video-contoh.mp4" type="video/mp4">
  </video>
</body>
</html>
```

### Penjelasan kode: video pertama

| Kode | Arti |
|---|---|
| `<video width="320" height="180">` | Pemutar video dengan ukuran tampil 320 × 180 piksel. |
| `controls` | Atribut boolean: tampilkan tombol putar, jeda, volume, layar penuh. Tanpa ini, pengunjung tidak bisa memutar video. |
| `poster="media/poster.png"` | Gambar yang tampil sebelum video diputar. |
| `<source src="..." type="video/webm">` | Satu pilihan file. `type` memberi tahu format, supaya browser tidak perlu mengunduh untuk mengecek. |
| `<source ... type="video/mp4">` | Pilihan cadangan. Browser memakai `source` **pertama** yang formatnya dia dukung. |
| `Browser kamu tidak mendukung video.` | Tampil hanya di browser yang sangat lama, yang tidak mengenal `video`. |

### Penjelasan kode: video kedua

| Atribut | Arti |
|---|---|
| `autoplay` | Putar otomatis saat halaman dibuka. |
| `muted` | Tanpa suara. Browser modern **menolak** autoplay video bersuara, karena mengganggu pengunjung. Jadi autoplay hampir selalu harus dipasangkan dengan `muted`. |
| `loop` | Ulangi terus. |
| `playsinline` | Di iPhone, putar di dalam halaman, bukan langsung layar penuh. |

### Hasilnya (dari percobaan)

- Video pertama memakai `video-contoh.webm`, karena itu `source` pertama dan Chromium mendukung WebM.
  Video dalam keadaan berhenti sampai tombol play diklik, dan menampilkan gambar poster.
- Video kedua langsung berjalan tanpa suara dan berulang. Durasinya 3 detik.

Format paling aman untuk semua browser: **MP4 (H.264)**. Kalau hanya mau menyediakan satu file, pakai
MP4.

## 8.2 Audio

Kode: `contoh/02-audio.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Audio</title>
</head>
<body>
  <h1>Bunyi Bel Perpustakaan</h1>
  <audio controls>
    <source src="media/bunyi-contoh.mp3" type="audio/mpeg">
    Browser kamu tidak mendukung audio.
  </audio>
</body>
</html>
```

### Penjelasan kode

Sama seperti `video`, tapi tanpa gambar:

- `<audio controls>`: pemutar suara dengan tombol. Tanpa `controls`, audio tidak terlihat sama sekali.
- `<source src="..." type="audio/mpeg">`: file MP3. `audio/mpeg` adalah nama resmi tipe untuk MP3.
- Atribut `autoplay`, `muted`, dan `loop` juga berlaku, tapi audio yang diputar otomatis hampir selalu
  diblokir browser dan sangat mengganggu. Hindari.

### Hasilnya

Pemutar audio kecil dengan tombol play, garis waktu, dan volume. Durasi file contoh 2 detik.

## 8.3 Iframe: halaman di dalam halaman

Kode: `contoh/03-iframe.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Iframe</title>
</head>
<body>
  <h1>Halaman lain di dalam halaman ini</h1>
  <iframe src="01-video.html" title="Halaman video tur perpustakaan" width="400" height="300"></iframe>

  <h2>Video YouTube</h2>
  <!-- salin kode dari tombol Bagikan > Sematkan di YouTube, lalu ganti VIDEO_ID dengan id videonya -->
  <iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID"
    title="Video YouTube tentang HTML" allowfullscreen></iframe>
</body>
</html>
```

### Penjelasan kode

- `<iframe>` (*inline frame*): jendela kecil yang menampilkan halaman lain di dalam halamanmu.
- `src`: alamat halaman yang ditampilkan. Iframe pertama menampilkan `01-video.html` dari folder yang
  sama.
- `title`: **wajib untuk aksesibilitas**. Pembaca layar mengumumkan judul ini supaya pengguna tahu isi
  bingkai.
- `width`, `height`: ukuran bingkai.
- `allowfullscreen`: izinkan isi iframe (misalnya video YouTube) masuk layar penuh.

### Menyematkan YouTube atau Google Maps

Jangan menulis kodenya sendiri. Ambil dari situsnya:

- **YouTube**: buka video → **Bagikan** → **Sematkan** → salin kode iframe.
- **Google Maps**: cari lokasi → **Bagikan** → **Sematkan peta** → salin.

Kode contoh berisi `VIDEO_ID` sebagai tempat id video. Selama belum diganti, iframe itu menampilkan
pesan error dari YouTube. Itu normal.

Banyak website (misalnya situs bank, Google, GitHub) **melarang** halamannya ditampilkan di iframe orang
lain, demi keamanan. Kalau iframe kosong atau menampilkan pesan penolakan, itulah sebabnya.

## Kesalahan umum

- Lupa `controls`, lalu bingung video tidak bisa diputar.
- `autoplay` tanpa `muted`, lalu video tidak berjalan.
- Mengunggah video ratusan MB ke repo atau hosting biasa. Video panjang sebaiknya di YouTube, lalu
  disematkan.
- Iframe tanpa `title`.
- Mencoba menampilkan situs yang melarang iframe.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/02-audio.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Pemutar media

File: [`latihan/01-media.html`](latihan/01-media.html)

Taruh satu video pendek (rekam dengan HP, beberapa detik) dan satu file audio di folder `media/`. Tampilkan keduanya dengan `controls`. Video diberi `poster`.

**Selesai kalau:**
- [ ] Video dan audio bisa diputar dan dijeda.
- [ ] Video punya poster.

### Level 2: Halaman acara

File: [`latihan/02-acara.html`](latihan/02-acara.html)

Halaman acara kampus fiktif: video latar yang otomatis berputar tanpa suara dan berulang, satu video YouTube yang disematkan, dan peta lokasi kampus dari Google Maps.

**Selesai kalau:**
- [ ] Video latar langsung berjalan.
- [ ] YouTube dan peta tampil.
- [ ] Setiap iframe punya `title`.

### Level 3: Format cadangan dan subtitle

File: [`latihan/03-video-subtitle.html`](latihan/03-video-subtitle.html)

1. Siapkan videomu dalam dua format (MP4 dan WebM), tulis dua `source`. Di Console jalankan `document.querySelector('video').currentSrc`, tukar urutan `source`, cek lagi. Tulis hasilnya di `jawaban.md`.
2. Cari tahu elemen `<track>` di MDN, buat file `media/subtitle-id.vtt` sendiri (minimal dua baris dengan waktu), lalu pasang subtitle ke video.

**Selesai kalau:**
- [ ] Kamu bisa menjelaskan kenapa `currentSrc` berubah.
- [ ] Subtitle muncul (buka lewat Live Server).

## Ringkasan

- `video` dan `audio` butuh `controls` supaya bisa dioperasikan.
- Beberapa `source`: browser memakai yang pertama didukung. MP4 paling aman.
- `autoplay` harus disertai `muted`.
- `iframe` menampilkan halaman lain, wajib `title`. Kode sematan diambil dari situs aslinya.

Berikutnya: [Bab 9. Tabel](../bab-09-tabel/materi.md)
