# Bab 13. Head, SEO, dan Viewport

> Prasyarat: [Bab 12](../bab-12-form/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Di bab 2 kamu menulis `head` sebagai bagian dari kerangka. Sekarang kita lihat isinya lebih dalam:
informasi yang tidak tampil di halaman, tapi menentukan bagaimana halaman tampil di **tab browser**,
**hasil pencarian Google**, **pratinjau WhatsApp/media sosial**, dan **layar HP**.

## 13.1 Head yang lengkap

Kode: `contoh/01-head-lengkap.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <!-- 1. pengodean karakter: wajib, paling atas -->
  <meta charset="UTF-8">
  <!-- 2. supaya tampilan menyesuaikan layar HP -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- 3. judul di tab browser dan hasil pencarian -->
  <title>Katalog Buku | Perpustakaan Kampus</title>
  <!-- 4. ringkasan halaman untuk mesin pencari -->
  <meta name="description" content="Cari dan pinjam lebih dari 10.000 buku di Perpustakaan Kampus.">
  <!-- 5. pratinjau saat tautan dibagikan di media sosial -->
  <meta property="og:title" content="Katalog Buku Perpustakaan Kampus">
  <meta property="og:description" content="Cari dan pinjam buku secara online.">
  <meta property="og:image" content="https://perpus.contoh.id/gambar/pratinjau.png">
  <!-- 6. ikon tab -->
  <link rel="icon" href="gambar/favicon.svg" type="image/svg+xml">
</head>
<body>
  <h1>Katalog Buku</h1>
  <p>Isi halaman.</p>
</body>
</html>
```

### Penjelasan kode

| No. | Kode | Dipakai oleh | Arti |
|---|---|---|---|
| 1 | `<meta charset="UTF-8">` | Browser | Pengodean huruf. Paling atas, sebelum teks apa pun. |
| 2 | `<meta name="viewport" ...>` | Browser HP | Dibahas di 13.2. |
| 3 | `<title>` | Tab, bookmark, Google | Judul halaman. Pola umum: `Nama Halaman \| Nama Situs`. Usahakan unik di setiap halaman, sekitar 50–60 karakter. |
| 4 | `<meta name="description">` | Google | Ringkasan halaman. Sering ditampilkan Google di bawah judul hasil pencarian (tapi Google boleh memilih teks lain). Sekitar 150–160 karakter. |
| 5 | `<meta property="og:...">` | WhatsApp, Facebook, LinkedIn, X | *Open Graph*: judul, deskripsi, dan gambar saat tautan dibagikan. `og:image` harus alamat lengkap (`https://...`). |
| 6 | `<link rel="icon">` | Tab browser | Favicon (bab 7). |

### SEO dari HTML

**SEO** (*Search Engine Optimization*) adalah usaha supaya halaman mudah ditemukan di mesin pencari. Yang
bisa dilakukan dari HTML sudah kamu pelajari:

- `title` dan `meta description` yang jelas dan unik.
- `lang="id"` di `html`.
- Satu `h1` yang menjelaskan isi halaman, struktur heading yang rapi (bab 3).
- `alt` pada gambar (bab 7).
- Teks tautan yang deskriptif, bukan "klik di sini" (bab 6).
- Elemen semantik (bab 11).

Yang terpenting tetap **isinya**: halaman yang benar-benar menjawab kebutuhan pembaca.

### Hasilnya

Halaman hanya menampilkan "Katalog Buku" dan satu paragraf. Semua yang lain tidak terlihat di halaman,
tapi bisa dicek:

- Tab browser: judul dan ikon.
- DevTools → Elements → `head`: semua `meta`.
- Pratinjau Open Graph baru bisa dicoba setelah halaman online (misalnya di GitHub Pages), dengan
  mengirim tautannya di WhatsApp.

## 13.2 Viewport: kenapa halaman terlihat kecil di HP

Kode: `contoh/02-tanpa-viewport.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Tanpa Viewport</title>
</head>
<body>
  <h1>Halaman tanpa meta viewport</h1>
  <p>Buka di mode HP (DevTools, ikon ponsel). Tulisan terlihat sangat kecil.</p>
</body>
</html>
```

Kode: `contoh/03-dengan-viewport.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dengan Viewport</title>
</head>
<body>
  <h1>Halaman dengan meta viewport</h1>
  <p>Buka di mode HP (DevTools, ikon ponsel). Tulisan berukuran normal.</p>
</body>
</html>
```

### Penjelasan kode

Kedua file hanya berbeda satu baris:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- `width=device-width`: lebar halaman = lebar layar perangkat.
- `initial-scale=1.0`: tidak diperbesar atau diperkecil saat pertama dibuka.

Tanpa baris ini, browser HP menganggap halamanmu dibuat untuk layar laptop. Halaman digambar selebar
**980 piksel**, lalu diperkecil seluruhnya supaya muat di layar HP.

### Hasilnya (dari percobaan, emulasi iPhone 13 dengan lebar layar 390)

| File | Lebar halaman (`innerWidth`) | Ukuran huruf paragraf di layar |
|---|---|---|
| Tanpa viewport | 980 | setara sekitar **6,4 piksel**: terlalu kecil, harus di-zoom |
| Dengan viewport | 390 | setara **16 piksel**: normal |

### Cara mencoba sendiri

1. Buka file dengan Live Server.
2. DevTools (`F12`) → klik ikon **Toggle device toolbar** (gambar HP dan tablet), atau `Ctrl+Shift+M`.
3. Pilih perangkat, misalnya iPhone 12 Pro, lalu muat ulang halaman.
4. Bandingkan kedua file.

Lebih baik lagi: buka di HP sungguhan. Kalau laptop dan HP terhubung ke Wi-Fi yang sama, buka
`http://[IP laptop]:5500/...` di HP. IP laptop bisa dilihat dengan `ipconfig` (Windows) atau di
pengaturan Wi-Fi (Mac).

## Kesalahan umum

- `title` sama di semua halaman ("Document" atau "Halaman").
- Lupa meta viewport, lalu mencoba memperbaiki tampilan HP dengan CSS dan bingung kenapa tidak berhasil.
- `og:image` memakai alamat relatif (`gambar/x.png`), sehingga tidak muncul di pratinjau.
- Mengisi `description` dengan daftar kata kunci, bukan kalimat.
- Menambah `user-scalable=no` di viewport, yang melarang pengguna zoom. Buruk untuk pengguna dengan
  penglihatan lemah.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/01-head-lengkap.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Periksa website sungguhan

Tidak ada kode, jawab di `latihan/jawaban.md`.

Buka tiga website (kampus, toko online, portal berita) → View Page Source. Catat di `jawaban.md` apakah ada `title`, `meta name="description"`, `meta property="og:image"`, dan `meta name="viewport"`.

**Selesai kalau:**
- [ ] Tabel di `jawaban.md` terisi untuk tiga website.

### Level 2: Head untuk halaman sendiri

File: [`latihan/02-blog-head.html`](latihan/02-blog-head.html)

Salin `blog.html` dari latihan bab 11 (`kelas-html/bab-11-semantik/latihan/02-blog.html`) ke file ini, lalu lengkapi `head`: `title` dengan pola `Judul Artikel | Nama Blog`, `meta description` 150–160 karakter, favicon, dan tag Open Graph.

**Selesai kalau:**
- [ ] `description` berupa kalimat 150–160 karakter.
- [ ] Ada favicon dan tag Open Graph.

### Level 3: Buktikan dengan angka

File: [`latihan/03-dengan-viewport.html`](latihan/03-dengan-viewport.html), [`latihan/03-tanpa-viewport.html`](latihan/03-tanpa-viewport.html)

Isi `03-dengan-viewport.html` dan `03-tanpa-viewport.html` dengan halaman yang sama, bedanya hanya meta viewport. Di mode perangkat DevTools, jalankan `innerWidth` di Console untuk HP dan tablet. Catat di `jawaban.md`, lalu jawab: apa yang tampil di Google kalau halaman tidak punya `meta description`?

**Selesai kalau:**
- [ ] Ketiga pertanyaan terjawab dengan angka atau sumber.

## Ringkasan

- `head` menentukan judul tab, hasil pencarian, pratinjau berbagi, dan tampilan di HP.
- `title` unik per halaman, `meta description` berupa kalimat ringkasan.
- Open Graph (`og:title`, `og:description`, `og:image` alamat lengkap) untuk pratinjau media sosial.
- Tanpa meta viewport, HP menggambar halaman selebar 980 piksel lalu memperkecilnya.

Berikutnya: [Bab 14. Aksesibilitas dan proyek akhir](../bab-14-aksesibilitas-proyek-akhir/materi.md)
