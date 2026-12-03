# Kunci Bab 8. Video, Audio, dan Iframe

[Kembali ke materi](materi.md)

## Level 1

```html
<video width="360" height="640" controls poster="media/poster.jpg">
  <source src="media/video-saya.mp4" type="video/mp4">
  Browser kamu tidak mendukung video.
</video>

<audio controls>
  <source src="media/suara-saya.mp3" type="audio/mpeg">
  Browser kamu tidak mendukung audio.
</audio>
```

Video HP biasanya tegak, jadi `width` lebih kecil dari `height`. Sesuaikan dengan ukuran videomu.

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pekan Literasi Kampus</title>
</head>
<body>
  <h1>Pekan Literasi Kampus</h1>

  <video width="640" height="360" autoplay muted loop playsinline>
    <source src="media/latar.mp4" type="video/mp4">
  </video>

  <h2>Video pengantar</h2>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/ID_VIDEO_YANG_KAMU_PILIH"
    title="Video pengantar tentang HTML" allowfullscreen></iframe>

  <h2>Lokasi</h2>
  <iframe src="https://www.google.com/maps/embed?pb=SALIN_DARI_GOOGLE_MAPS" width="600" height="450"
    title="Peta lokasi kampus" loading="lazy"></iframe>
</body>
</html>
```

Ganti `src` kedua iframe dengan kode yang kamu salin dari tombol **Sematkan** di YouTube dan Google
Maps. Kode salinan biasanya membawa atribut tambahan (`frameborder`, `allow`, `style`). Boleh dipakai,
tapi tambahkan `title` sendiri karena kode salinan sering tidak menyertakannya.

## Level 3

### 1. `currentSrc`

```html
<video controls width="360" height="640">
  <source src="media/video-saya.webm" type="video/webm">
  <source src="media/video-saya.mp4" type="video/mp4">
</video>
```

Di Chrome, `document.querySelector('video').currentSrc` berakhiran `video-saya.webm`. Setelah urutan
ditukar (MP4 di atas), hasilnya berakhiran `video-saya.mp4`. Alasannya: browser memeriksa `source` dari
atas dan memakai yang **pertama** formatnya didukung. Chrome mendukung keduanya, jadi yang dipakai
selalu yang paling atas. (Ini sama dengan hasil percobaan contoh bab 8.)

Konversi dengan ffmpeg, kalau terpasang:

```bash
ffmpeg -i video-saya.mp4 -c:v libvpx-vp9 -b:v 1M -c:a libopus video-saya.webm
```

### 2. Subtitle dengan `track`

File `media/subtitle-id.vtt`:

```
WEBVTT

00:00:00.000 --> 00:00:02.000
Ini perpustakaan kampus kami.

00:00:02.000 --> 00:00:04.000
Buka setiap hari kerja.
```

Di HTML:

```html
<video controls width="360" height="640">
  <source src="media/video-saya.mp4" type="video/mp4">
  <track src="media/subtitle-id.vtt" kind="subtitles" srclang="id" label="Bahasa Indonesia" default>
</video>
```

- `kind="subtitles"`: jenis teks.
- `srclang="id"`: bahasa subtitle.
- `label`: nama yang muncul di menu subtitle pemutar.
- `default`: subtitle langsung aktif.
- Baris pertama file `.vtt` wajib `WEBVTT`, lalu baris kosong. Waktu ditulis `jam:menit:detik.milidetik`.
