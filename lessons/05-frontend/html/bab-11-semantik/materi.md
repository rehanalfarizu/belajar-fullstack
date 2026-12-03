# Bab 11. Elemen Semantik

> Prasyarat: [Bab 10](../bab-10-block-inline-div-span/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

**Semantik** artinya "makna". Elemen semantik adalah elemen yang namanya menjelaskan isinya. Bandingkan:

```html
<div class="atas">...</div>          <!-- browser tidak tahu ini apa -->
<header>...</header>                 <!-- browser tahu ini bagian kepala -->
```

Keduanya tampil sama (block tanpa gaya), tapi yang kedua bisa dipahami oleh:

- **Pembaca layar**: pengguna tunanetra bisa langsung loncat ke menu (`nav`) atau isi utama (`main`).
- **Mesin pencari**: lebih mudah tahu bagian mana yang merupakan artikel utama.
- **Programmer lain** (dan dirimu enam bulan lagi): kode lebih mudah dibaca daripada `div` di
  mana-mana.

## 11.1 Tata letak halaman

Kode: `contoh/01-semantik-layout.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog Perpustakaan</title>
</head>
<body>
  <header>
    <h1>Blog Perpustakaan Kampus</h1>
    <nav>
      <a href="#">Beranda</a> |
      <a href="#">Katalog</a> |
      <a href="#">Tentang</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>5 Buku Wajib Mahasiswa Informatika</h2>
      <p>Diterbitkan <time datetime="2026-11-25">25 November 2026</time></p>

      <section>
        <h3>Buku pertama</h3>
        <p>Penjelasan buku pertama...</p>
      </section>

      <section>
        <h3>Buku kedua</h3>
        <p>Penjelasan buku kedua...</p>
      </section>

      <figure>
        <img src="gambar/gedung-kecil.svg" alt="Gedung perpustakaan" width="400" height="400" style="width: 200px; height: auto;">
        <figcaption>Ruang baca lantai 2.</figcaption>
      </figure>
    </article>

    <aside>
      <h2>Artikel lain</h2>
      <ul>
        <li><a href="#">Cara meminjam e-book</a></li>
        <li><a href="#">Jam buka saat libur</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Perpustakaan Kampus</p>
  </footer>
</body>
</html>
```

### Penjelasan kode

```
┌─────────────────────────────────────────┐
│ header   (h1 + nav)                     │
├─────────────────────────────────────────┤
│ main                                    │
│  ┌──────────────────────┐  ┌─────────┐  │
│  │ article              │  │ aside   │  │
│  │  section             │  │         │  │
│  │  section             │  │         │  │
│  │  figure              │  │         │  │
│  └──────────────────────┘  └─────────┘  │
├─────────────────────────────────────────┤
│ footer                                  │
└─────────────────────────────────────────┘
```

(Tanpa CSS, semuanya tersusun ke bawah. Posisi berdampingan seperti gambar di atas dibuat dengan CSS.)

| Elemen | Arti | Aturan |
|---|---|---|
| `<header>` | Bagian kepala: logo, judul situs, menu | Boleh lebih dari satu (misalnya `header` di dalam `article`) |
| `<nav>` | Kumpulan tautan navigasi **utama** | Tidak semua kumpulan tautan perlu `nav`. Tautan di footer biasanya tidak. |
| `<main>` | Isi **utama** halaman, yang berbeda di setiap halaman | **Hanya satu** per halaman, tidak di dalam `header`/`footer`/`article` |
| `<article>` | Konten yang **berdiri sendiri** dan masuk akal kalau dipindah ke situs lain: artikel blog, berita, komentar, kartu produk | |
| `<section>` | Bagian dari sebuah konten, **biasanya diawali heading** | Kalau tidak ada judul yang cocok, mungkin yang kamu perlukan `div` |
| `<aside>` | Konten sampingan yang terkait tapi tidak utama: artikel terkait, iklan, info tambahan | |
| `<footer>` | Bagian kaki: hak cipta, kontak, tautan tambahan | |
| `<time datetime="2026-11-25">` | Tanggal atau waktu. `datetime` berisi format yang bisa dibaca mesin (tahun-bulan-hari), teks di dalamnya untuk manusia | |

### Cara memilih

1. Apakah ini menu utama? → `nav`
2. Apakah bisa berdiri sendiri? → `article`
3. Apakah bagian dari sesuatu dan punya judul? → `section`
4. Apakah sampingan? → `aside`
5. Tidak ada yang cocok, hanya untuk mengelompokkan supaya bisa diberi gaya? → `div`

### Hasilnya

Tampilannya biasa saja: semua elemen tersusun dari atas ke bawah, seperti `div`. Semantik tidak mengubah
tampilan. Coba DevTools → **Accessibility** (di panel Elements): pohon aksesibilitas menampilkan
`banner` untuk header, `navigation` untuk nav, `main`, `article`, `complementary` untuk aside, dan
`contentinfo` untuk footer. Itulah yang "dilihat" pembaca layar.

## 11.2 Elemen semantik kecil

Kode: `contoh/02-details-mark-time.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Details, Mark, dan Time</title>
</head>
<body>
  <h1>Tanya Jawab</h1>

  <details>
    <summary>Berapa lama boleh meminjam?</summary>
    <p>Tujuh hari, dan bisa diperpanjang satu kali.</p>
  </details>

  <details open>
    <summary>Berapa dendanya?</summary>
    <p>Rp1.000 per hari, <mark>maksimal Rp50.000</mark>.</p>
  </details>

  <p>Libur semester mulai <time datetime="2027-01-15">15 Januari 2027</time>.</p>
</body>
</html>
```

### Penjelasan kode

| Elemen | Arti |
|---|---|
| `<details>` | Kotak yang bisa dibuka-tutup **tanpa JavaScript**. |
| `<summary>` | Teks yang selalu terlihat dan diklik untuk membuka. Harus menjadi isi pertama `details`. |
| `open` | Atribut boolean: `details` dalam keadaan terbuka saat halaman dimuat. |
| `<mark>` | Teks yang disorot karena relevan (misalnya kata yang dicari). |
| `<time>` | Tanggal, seperti di 11.1. |

### Hasilnya (dari percobaan)

Pertanyaan pertama tertutup, pertanyaan kedua terbuka (`open` bernilai `false` dan `true`). Klik
pertanyaan pertama: jawabannya muncul. "maksimal Rp50.000" berlatar kuning.

## Kesalahan umum

- "Div soup": semua bagian halaman memakai `div`.
- Lebih dari satu `main`.
- `section` tanpa heading, dipakai hanya sebagai pengganti `div`.
- Setiap kumpulan tautan dibungkus `nav`.
- Mengira semantik akan mengubah tampilan.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/01-semantik-layout.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Tebak elemennya

Tidak ada kode, jawab di `latihan/jawaban.md`.

Buka sebuah portal berita. Gambar kerangka halamannya (kotak-kotak) di kertas atau di `jawaban.md`, lalu beri label elemen semantik untuk setiap kotak.

**Selesai kalau:**
- [ ] Ada minimal `header`, `nav`, `main`, `article`, `aside`, dan `footer`.

### Level 2: Halaman blog

File: [`latihan/02-blog.html`](latihan/02-blog.html)

Satu artikel blog tentang pengalamanmu belajar HTML: `header` + `nav` (tiga tautan); `main` berisi `article` dengan judul, tanggal (`time`), minimal dua `section` bersubjudul, dan FAQ dengan tiga `details`; `aside` berisi daftar artikel lain; `footer` berisi hak cipta.

**Selesai kalau:**
- [ ] Tidak ada `div` sama sekali.
- [ ] Hanya satu `main` dan satu `h1`.
- [ ] Validator bersih.

### Level 3: Ubah div soup

File: [`latihan/03-div-soup.html`](latihan/03-div-soup.html)

Ubah kode di file ini menjadi semantik. Tidak semua `div` harus diganti. Tulis alasan setiap keputusan di `jawaban.md`.

**Selesai kalau:**
- [ ] Minimal lima elemen semantik berbeda.
- [ ] Tanggal memakai `time`.
- [ ] DevTools → Accessibility menampilkan landmark yang benar.

## Ringkasan

- Elemen semantik menjelaskan isinya dan membantu pembaca layar, mesin pencari, dan programmer.
- `header`, `nav`, `main` (satu saja), `article`, `section` (dengan heading), `aside`, `footer`.
- `details` + `summary` untuk buka-tutup tanpa JavaScript. `time` untuk tanggal, `mark` untuk sorotan.
- `div` tetap boleh, kalau memang tidak ada elemen yang lebih tepat.

Berikutnya: [Bab 12. Form](../bab-12-form/materi.md)
