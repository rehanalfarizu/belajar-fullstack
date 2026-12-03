# Bab 5. Teks dan Font

> Prasyarat: [Bab 4](../bab-04-warna-satuan-variabel/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sebagian besar isi web adalah teks. Tipografi yang baik membuat orang betah membaca. Kabar baiknya, cukup
beberapa property untuk hasil yang rapi.

## 5.1 Property teks yang paling sering dipakai

Kode: `contoh/01-font.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Font dan Teks</title>
  <style>
    body {
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      font-size: 1rem;
      line-height: 1.6;
      color: #1e293b;
    }

    h1 {
      font-size: 2.25rem;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .lead {
      font-size: 1.25rem;
      color: #475569;
    }

    .label {
      font-size: 0.875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    a {
      color: #1d4ed8;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <h1>Panduan Perpustakaan</h1>
  <p class="lead">Semua yang perlu kamu tahu sebelum meminjam buku.</p>
  <p>Perpustakaan buka Senin sampai Jumat. Bawa kartu mahasiswa setiap kali meminjam.</p>
  <p class="label">Penting</p>
  <p><a href="#">Tautan tanpa garis bawah</a></p>
</body>
</html>
```

### Penjelasan kode

| Property | Contoh | Arti |
|---|---|---|
| `font-family` | `system-ui, ..., sans-serif` | Daftar font **cadangan**, dicoba dari kiri. Yang terakhir selalu jenis umum (`sans-serif`, `serif`, `monospace`) supaya pasti ada. `system-ui` memakai font bawaan sistem operasi: cepat dan rapi. Nama font berspasi ditulis dalam tanda kutip. |
| `font-size` | `1rem`, `2.25rem` | Ukuran huruf (bab 4: pakai `rem`). |
| `font-weight` | `400` normal, `600`, `700` tebal | Ketebalan. |
| `line-height` | `1.6` | Jarak antarbaris. **Tanpa satuan** berarti 1.6 × ukuran huruf elemen itu. Teks isi nyaman di 1.5–1.7, judul lebih rapat (1.1–1.3). |
| `letter-spacing` | `0.08em` | Jarak antarhuruf. Sedikit renggang untuk huruf kapital kecil, sedikit rapat untuk judul besar. |
| `text-transform` | `uppercase` | Tampil kapital tanpa mengubah teks aslinya di HTML. |
| `text-decoration` | `none` | Menghilangkan garis bawah tautan. Hati-hati: tautan harus tetap bisa dibedakan dari teks biasa (lewat warna dan gaya saat `:hover`/`:focus`, bab 12). |
| `text-align` | `left`, `center`, `right`, `justify` | Perataan. |

`line-height` dan `font-family` diwariskan (bab 3), jadi cukup diatur sekali di `body`.

### Hasilnya

Judul besar dan rapat, paragraf pembuka lebih besar dan abu-abu, label "PENTING" kapital kecil dan
renggang, tautan biru tanpa garis bawah. Di HTML, teks label tetap ditulis "Penting".

### Memakai font dari luar

Untuk font khusus, misalnya dari Google Fonts: pilih font di situsnya, salin `<link>` yang diberikan ke
`head`, lalu pakai namanya di `font-family`. Setiap font tambahan memperlambat halaman, jadi pakai
seperlunya (satu atau dua jenis).

## 5.2 Keterbacaan

Kode: `contoh/02-keterbacaan.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Keterbacaan</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
    }

    .lebar {
      line-height: 1.2;
    }

    .nyaman {
      max-width: 65ch;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <h2>Tanpa batas lebar</h2>
  <p class="lebar">Paragraf panjang yang membentang selebar layar sulit dibaca, karena mata harus bergerak jauh dari ujung kanan kembali ke awal baris berikutnya dan sering kehilangan baris. Coba buka halaman ini di layar lebar dan rasakan sendiri bedanya dengan paragraf di bawah.</p>
  <h2>Dibatasi 65 karakter</h2>
  <p class="nyaman">Paragraf panjang yang membentang selebar layar sulit dibaca, karena mata harus bergerak jauh dari ujung kanan kembali ke awal baris berikutnya dan sering kehilangan baris. Coba buka halaman ini di layar lebar dan rasakan sendiri bedanya dengan paragraf di atas.</p>
</body>
</html>
```

### Penjelasan kode

- `max-width: 65ch`: lebar maksimal 65 karakter. Satuan `ch` adalah lebar karakter "0" pada font itu.
  Baris yang nyaman dibaca berisi sekitar 50–75 karakter.
- `line-height: 1.6` versus `1.2`: jarak antarbaris yang lebih longgar membuat mata mudah menemukan baris
  berikutnya.

### Hasilnya

Di layar lebar, paragraf pertama membentang penuh dan barisnya rapat. Paragraf kedua berhenti sekitar 65
karakter dan lebih mudah diikuti.

## Kesalahan umum

- `font-family` tanpa jenis umum di akhir.
- `line-height` dengan satuan `px` di `body`: anak dengan huruf lebih besar jadi bertumpuk.
- Teks isi di bawah 16 px.
- Terlalu banyak jenis font dan ukuran. Pilih satu skala ukuran (misalnya 0.875, 1, 1.25, 1.5, 2.25 rem)
  dan konsisten.
- Menulis teks KAPITAL langsung di HTML. Pakai `text-transform`, supaya pembaca layar tidak membacanya
  sebagai singkatan huruf demi huruf.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-font.html`. Lalu ganti `system-ui` dengan `Georgia, serif` dan bandingkan.

**Selesai kalau:**
- [ ] Tampilan sama dengan contoh sebelum diganti.

### Level 1: Artikel yang nyaman dibaca

File: [`latihan/01-artikel.html`](latihan/01-artikel.html)

Buat satu artikel (judul, paragraf pembuka, tiga paragraf isi, satu kutipan `blockquote`). Atur: font sistem di `body`, ukuran isi 1rem, `line-height` 1.6, lebar maksimal 65ch, judul 2rem dengan `line-height` 1.2, pembuka 1.25rem.

**Selesai kalau:**
- [ ] Semua ukuran memakai `rem`.
- [ ] Lebar paragraf tidak melebihi sekitar 65 karakter di layar lebar.

### Level 2: Skala tipografi dengan variabel

File: [`latihan/02-skala.html`](latihan/02-skala.html)

Buat variabel ukuran huruf di `:root`: `--teks-kecil` 0.875rem, `--teks` 1rem, `--teks-besar` 1.25rem, `--judul-3` 1.5rem, `--judul-2` 2rem, `--judul-1` 2.5rem. Pakai untuk `h1`, `h2`, `h3`, `p`, dan `small`. Lalu ubah ukuran huruf bawaan browser (Pengaturan → Tampilan → Ukuran font) dan perhatikan.

**Selesai kalau:**
- [ ] Semua ukuran lewat variabel.
- [ ] Semua teks ikut membesar saat ukuran font browser dibesarkan.

### Level 3: Tiru tipografi website sungguhan

File: [`latihan/03-tiru.html`](latihan/03-tiru.html)

Pilih satu halaman artikel dari portal berita atau blog. Dengan DevTools → Computed, catat di `jawaban.md`: font, ukuran, `line-height`, dan lebar paragraf isi, juga ukuran judulnya. Lalu buat ulang tipografinya di file ini dengan teks milikmu sendiri.

**Selesai kalau:**
- [ ] Lima nilai dicatat dari website aslinya.
- [ ] Tampilan tipografimu mirip, tanpa menyalin CSS-nya.

## Ringkasan

- `font-family` dengan cadangan, `font-size` dalam `rem`, `line-height` tanpa satuan.
- `font-weight`, `letter-spacing`, `text-transform`, `text-decoration`, `text-align`.
- Batasi lebar teks sekitar 65ch dan beri `line-height` 1.5–1.7.

Berikutnya: [Bab 6. Box model](../bab-06-box-model/materi.md)
