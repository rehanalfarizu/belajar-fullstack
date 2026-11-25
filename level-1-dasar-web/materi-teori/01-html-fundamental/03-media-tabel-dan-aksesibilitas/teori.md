# Media, Tabel, dan Aksesibilitas: Halaman yang Bisa Dipakai Semua Orang

> Waktu baca: 20 menit. Prasyarat: [form dan input](../02-form-dan-input/teori.md).

## Kenapa ini penting

Halaman portfolio, toko online, dan dashboard penuh dengan gambar, video, dan tabel. Kalau
ditulis sembarangan, halamannya lambat dimuat di HP, tidak muncul di Google, dan tidak
bisa dipakai oleh orang dengan keterbatasan penglihatan.

**Aksesibilitas** (sering disingkat *a11y*) artinya halaman bisa dipakai semua orang,
termasuk yang memakai pembaca layar atau hanya keyboard. Beberapa perusahaan dan instansi
pemerintah mewajibkannya. Bagi kamu sebagai pelamar, memahami aksesibilitas menunjukkan
bahwa kamu memikirkan pengguna, bukan hanya tampilan.

## Gambar

```html
<img
  src="foto-kecil.jpg"
  srcset="foto-kecil.jpg 480w, foto-besar.jpg 1200w"
  sizes="(max-width: 600px) 480px, 1200px"
  alt="Rina presentasi proyek digital twin di lomba IoT"
  width="1200"
  height="800"
  loading="lazy"
/>
```

| Atribut | Kenapa |
|---|---|
| `alt` | Dibacakan pembaca layar, tampil kalau gambar gagal dimuat, dibaca Google |
| `srcset` + `sizes` | Browser memilih file yang sesuai layar; HP tidak perlu mengunduh gambar raksasa |
| `width` + `height` | Browser menyiapkan ruang sebelum gambar selesai dimuat, jadi halaman tidak "melompat" |
| `loading="lazy"` | Gambar di bawah layar baru diunduh saat hampir terlihat |

### Menulis `alt` yang baik

- Jelaskan **isi dan maksud** gambar, bukan "gambar" atau "foto".
- Gambar yang hanya hiasan (garis, pola latar): `alt=""` (kosong, tapi tetap ditulis),
  supaya pembaca layar melewatinya.
- Gambar yang berisi teks penting (misalnya poster): tulis teksnya di `alt`.

### Gambar dengan keterangan

```html
<figure>
  <img src="dashboard.png" alt="Dashboard digital twin menampilkan suhu ruangan per jam" />
  <figcaption>Dashboard TwinSpace, juara 1 kategori IoT.</figcaption>
</figure>
```

## Video, audio, dan iframe

```html
<video controls width="640" poster="sampul.jpg">
  <source src="demo.mp4" type="video/mp4" />
  Browser kamu tidak mendukung video.
</video>

<audio controls>
  <source src="lagu.mp3" type="audio/mpeg" />
</audio>

<iframe
  src="https://www.youtube.com/embed/ID_VIDEO"
  title="Demo aplikasi pemesanan"
  width="560"
  height="315"
  allowfullscreen
></iframe>
```

- `controls` menampilkan tombol putar. Tanpa itu, pengguna tidak bisa memutar.
- Teks di dalam `<video>` tampil kalau browser tidak mendukung video.
- `<iframe>` menampilkan halaman lain di dalam halamanmu (YouTube, Google Maps). Atribut
  `title` wajib supaya pembaca layar tahu isinya.

## Tabel: hanya untuk data

Tabel dipakai untuk data yang memang berbentuk baris dan kolom, seperti jadwal kuliah
atau daftar nilai. **Bukan** untuk menyusun tata letak halaman; itu tugas CSS.

```html
<table>
  <caption>Jadwal kuliah semester 7</caption>
  <thead>
    <tr>
      <th scope="col">Hari</th>
      <th scope="col">Mata kuliah</th>
      <th scope="col">Ruang</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Senin</th>
      <td>Big Data</td>
      <td>5.3.1</td>
    </tr>
    <tr>
      <th scope="row">Rabu</th>
      <td>Skripsi</td>
      <td>-</td>
    </tr>
  </tbody>
</table>
```

| Elemen | Fungsi |
|---|---|
| `<caption>` | Judul tabel |
| `<thead>`, `<tbody>` | Bagian kepala dan isi |
| `<tr>` | Satu baris |
| `<th>` | Sel judul. `scope="col"` = judul kolom, `scope="row"` = judul baris |
| `<td>` | Sel data biasa |

Dengan `<th scope>`, pembaca layar bisa membacakan "Rabu, Mata kuliah: Skripsi" alih-alih
hanya "Skripsi".

## Aksesibilitas: lima kebiasaan dasar

1. **Gambar punya `alt`** yang bermakna (atau kosong untuk hiasan).
2. **Isian form punya `<label>`** (lihat topik sebelumnya).
3. **Heading berurutan** dan satu `<h1>`.
4. **Bisa dipakai dengan keyboard.** Coba tekan `Tab` berkali-kali: semua tautan, tombol,
   dan isian harus bisa dicapai dan terlihat sedang dipilih. Pakai `<button>` untuk aksi
   dan `<a>` untuk pindah halaman, bukan `<div onclick>`, karena `<div>` tidak bisa
   dicapai dengan keyboard.
5. **Teks tautan yang jelas.** "Lihat proyek digital twin" lebih baik daripada "klik di
   sini", karena pembaca layar bisa menampilkan daftar semua tautan tanpa konteks.

## SEO dasar: supaya ditemukan di Google

*SEO* (*Search Engine Optimization*) adalah usaha agar halaman mudah ditemukan mesin
pencari. Dasarnya justru sama dengan aksesibilitas:

```html
<head>
  <title>Rina Wulandari, Web Developer | Portfolio</title>
  <meta
    name="description"
    content="Portfolio Rina: proyek web React dan Node.js, dashboard digital twin."
  />
</head>
```

- `<title>` unik untuk setiap halaman dan menjelaskan isinya.
- `meta description` menjadi teks ringkasan di bawah judul di hasil pencarian.
- Heading yang benar, `alt` yang jelas, dan elemen semantik membantu Google memahami
  halamanmu.

## Kesalahan umum

- **`alt="gambar"`** atau tidak ada `alt` sama sekali.
- **Gambar 4 MB dari kamera** dipasang langsung. Kecilkan dulu, dan pakai `srcset`.
- **Tabel untuk tata letak.**
- **`<div onclick="...">` sebagai tombol.** Tidak bisa dipakai dengan keyboard.
- **Semua tautan berbunyi "klik di sini".**

## Ringkasan

- Gambar: `alt` bermakna, `width`/`height`, `loading="lazy"`, `srcset` untuk ukuran berbeda.
- Video dan audio butuh `controls`; iframe butuh `title`.
- Tabel hanya untuk data, lengkap dengan `caption`, `thead`, `th scope`.
- Aksesibilitas: alt, label, heading, keyboard, teks tautan yang jelas.
- SEO dasar dimulai dari `title`, `meta description`, dan HTML yang semantik.

## Lanjut

- Praktikum: [tabel jadwal](../../../materi-praktikum/01-latihan-html/soal/03-tabel-jadwal.md),
  [halaman portfolio](../../../materi-praktikum/01-latihan-html/soal/05-halaman-portfolio.md),
  [navigasi dropdown](../../../materi-praktikum/01-latihan-html/soal/07-navigasi-dropdown.md),
  dan [SEO dan aksesibilitas](../../../materi-praktikum/01-latihan-html/soal/08-seo-accessibility.md).
- Materi berikutnya: [CSS](../../02-css-fundamental/README.md).
