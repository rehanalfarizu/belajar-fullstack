# Bab 6. Tautan (Link)

> Prasyarat: [Bab 5](../bab-05-daftar/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/). Buka **dengan Live Server**, karena
> beberapa tautan di bab ini tidak bekerja benar kalau file dibuka dengan klik dua kali.

Tautan adalah huruf "H" di HTML: *HyperText*, teks yang bisa membawamu ke halaman lain. Tanpa tautan,
web hanyalah kumpulan dokumen yang terpisah.

## 6.1 Struktur folder contoh

```
bab-06/
├── index.html
├── katalog.html
├── bookmark.html
└── halaman/
    ├── jam-buka.html
    ├── aturan.txt
    └── info/
        └── kontak.html
```

Simpan gambar ini di kepala. Semua tautan di bab ini dijelaskan berdasarkan posisi file di pohon folder.

## 6.2 Elemen `a` dan jenis URL

Kode: `contoh/index.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Beranda Perpustakaan</title>
</head>
<body>
  <h1>Beranda</h1>

  <h2>Relative URL</h2>
  <ul>
    <li><a href="katalog.html">Katalog</a> (file di folder yang sama)</li>
    <li><a href="halaman/jam-buka.html">Jam buka</a> (masuk ke folder halaman)</li>
    <li><a href="halaman/info/kontak.html">Kontak</a> (masuk dua folder)</li>
  </ul>

  <h2>Absolute URL</h2>
  <ul>
    <li><a href="https://developer.mozilla.org/id/docs/Web/HTML" target="_blank" rel="noopener noreferrer"
        title="Dibuka di tab baru">Belajar HTML di MDN</a></li>
  </ul>

  <h2>Tautan khusus</h2>
  <ul>
    <li><a href="mailto:perpus@kampus.ac.id">Kirim email ke perpustakaan</a></li>
    <li><a href="tel:+62274123456">Telepon</a> perpustakaan</li>
    <li><a href="halaman/aturan.txt" download>Unduh aturan peminjaman</a></li>
  </ul>
</body>
</html>
```

### Penjelasan kode: elemen `a`

```html
<a href="katalog.html">Katalog</a>
```

- `a` (*anchor*): elemen tautan.
- `href` (*hypertext reference*): **ke mana** tautan pergi. Tanpa `href`, `a` hanya teks biasa.
- `Katalog`: teks yang diklik. Tulis teks yang menjelaskan tujuannya, bukan "klik di sini".

### Absolute URL dan relative URL

**Absolute URL** adalah alamat lengkap, diawali protokol: `https://developer.mozilla.org/...`. Dipakai
untuk ke website lain.

**Relative URL** adalah alamat yang dihitung **dari lokasi file yang sedang dibuka**. Dipakai untuk
halaman di website sendiri. Aturannya:

| Bentuk | Artinya | Contoh dari `index.html` |
|---|---|---|
| `nama.html` | File di folder yang sama | `katalog.html` |
| `folder/nama.html` | Masuk ke folder | `halaman/jam-buka.html` |
| `../nama.html` | Naik satu folder | (dari `halaman/jam-buka.html`) `../index.html` |
| `../../nama.html` | Naik dua folder | (dari `halaman/info/kontak.html`) `../../index.html` |
| `/nama.html` | Dari **akar** server, bukan dari folder ini | `/index.html` |

### Hasilnya (dari percobaan, semua path di bawah relatif terhadap folder `contoh/`)

| Tautan | Ditulis di | Menuju |
|---|---|---|
| `katalog.html` | `index.html` | `katalog.html` |
| `halaman/jam-buka.html` | `index.html` | `halaman/jam-buka.html` |
| `../index.html` | `halaman/jam-buka.html` | `index.html` |
| `../../index.html` | `halaman/info/kontak.html` | `index.html` |
| `/index.html` | `halaman/info/kontak.html` | `/index.html` di **akar server**, bukan beranda contoh ini. Dengan Live Server yang dibuka dari folder repo, akarnya adalah folder repo, jadi hasilnya halaman tidak ditemukan. |

Baris terakhir adalah jebakan umum. `/` di depan berarti "mulai dari akar website". Kalau websitenya
nanti dipasang di subfolder (misalnya GitHub Pages di `username.github.io/nama-repo/`), tautan yang
diawali `/` bisa salah alamat. Untuk latihan, pakai relative URL tanpa `/` di depan.

### Atribut lain di `a`

| Atribut | Arti |
|---|---|
| `target="_blank"` | Buka di tab baru. Pakai seperlunya, misalnya untuk website lain. |
| `rel="noopener noreferrer"` | Pasangan `target="_blank"`: halaman baru tidak bisa mengendalikan tab asal, dan tidak diberi tahu dari mana pengunjung datang. |
| `title="..."` | Keterangan yang muncul saat kursor diarahkan ke tautan. |
| `download` | Atribut boolean: file diunduh, bukan dibuka. Bekerja untuk file di website yang sama. |

### Tautan khusus

| href | Saat diklik |
|---|---|
| `mailto:perpus@kampus.ac.id` | Membuka aplikasi email dengan alamat tujuan terisi |
| `tel:+62274123456` | Di HP, membuka aplikasi telepon. Tulis nomor dengan kode negara, tanpa spasi. |

## 6.3 Halaman lain dan `../`

Kode: `contoh/halaman/jam-buka.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jam Buka</title>
</head>
<body>
  <h1>Jam Buka</h1>
  <p>Senin–Jumat, 08.00–16.00.</p>
  <!-- naik satu folder dengan ../ -->
  <p><a href="../index.html">Kembali ke beranda</a></p>
  <p><a href="info/kontak.html">Lihat kontak</a></p>
</body>
</html>
```

Kode: `contoh/halaman/info/kontak.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kontak</title>
</head>
<body>
  <h1>Kontak</h1>
  <p>Email: perpus@kampus.ac.id</p>
  <!-- naik dua folder -->
  <p><a href="../../index.html">Kembali ke beranda</a></p>
  <!-- diawali / berarti dari akar situs (root), bukan dari folder ini -->
  <p><a href="/index.html">Ke /index.html di akar server</a></p>
</body>
</html>
```

### Penjelasan kode

Di `jam-buka.html`, file ini ada di folder `halaman/`. Untuk kembali ke `index.html`, naik satu folder:
`../index.html`. Untuk ke kontak, masuk ke `info/`: `info/kontak.html` (bukan `halaman/info/...`, karena
kita sudah berada di `halaman/`).

Di `kontak.html`, file ada di `halaman/info/`, jadi perlu naik dua kali: `../../index.html`.

Cara menghitung: lihat posisi file **yang berisi tautan**, lalu jalan di pohon folder sampai ke tujuan.
Setiap naik satu tingkat = `../`, setiap masuk folder = `namafolder/`.

## 6.4 Bookmark: tautan ke bagian halaman

Kode: `contoh/bookmark.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bookmark</title>
</head>
<body>
  <h1>Tanya Jawab</h1>
  <nav>
    <a href="#pinjam">Cara meminjam</a> |
    <a href="#kembali">Cara mengembalikan</a> |
    <a href="#denda">Denda</a>
  </nav>

  <h2 id="pinjam">Cara meminjam</h2>
  <p>Bawa kartu mahasiswa ke meja sirkulasi.</p>
  <p style="height: 600px;">(ruang kosong supaya halaman panjang)</p>

  <h2 id="kembali">Cara mengembalikan</h2>
  <p>Masukkan buku ke kotak pengembalian.</p>
  <p style="height: 600px;">(ruang kosong supaya halaman panjang)</p>

  <h2 id="denda">Denda</h2>
  <p>Rp1.000 per hari. <a href="#">Kembali ke atas</a></p>
</body>
</html>
```

### Penjelasan kode

1. Beri `id` unik pada elemen tujuan: `<h2 id="denda">`.
2. Tautan menuju `#` + id: `<a href="#denda">`.
3. `<a href="#">` kembali ke atas halaman.

Bisa juga digabung dengan halaman lain: `bookmark.html#denda` membuka halaman itu langsung di bagian
denda.

### Hasilnya

Saat "Denda" diklik, halaman menggulir ke judul "Denda" (dalam percobaan, posisi gulir pindah ke sekitar
880 piksel dari atas), dan alamat di browser berakhiran `#denda`.

`id` harus **unik** dalam satu halaman. Dua elemen dengan `id="denda"` membuat tautan bingung.

## Kesalahan umum

- `href` salah karena lupa posisi file sendiri, misalnya menulis `halaman/info/kontak.html` dari dalam
  folder `halaman/`.
- Memakai `/` di depan tanpa memahami artinya.
- Menulis path komputer sendiri: `C:\Users\...\index.html` atau `file:///...`. Di laptopmu bekerja, di
  internet rusak.
- Teks tautan "klik di sini". Pembaca layar sering membacakan daftar tautan saja, dan "klik di sini"
  lima kali tidak berarti apa-apa.
- `target="_blank"` di semua tautan.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/bookmark.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Dua halaman

File: [`latihan/level-1/index.html`](latihan/level-1/index.html), [`latihan/level-1/tentang.html`](latihan/level-1/tentang.html)

Di folder `level-1/`, buat `index.html` dan `tentang.html` yang saling bertautan. `index.html` juga punya tautan ke website kampus yang terbuka di tab baru.

**Selesai kalau:**
- [x] Bisa bolak-balik antar dua halaman.
- [x] Tautan kampus di tab baru dengan `rel="noopener noreferrer"`.

### Level 2: Website mini tiga tingkat

File: [`latihan/level-2/index.html`](latihan/level-2/index.html), [`latihan/level-2/proyek/index.html`](latihan/level-2/proyek/index.html), [`latihan/level-2/proyek/tugas-akhir/index.html`](latihan/level-2/proyek/tugas-akhir/index.html), [`latihan/level-2/kontak.html`](latihan/level-2/kontak.html)

File di folder `level-2/` sudah disiapkan sesuai struktur di bawah. Setiap halaman punya menu dengan tautan ke **semua** halaman lain. `kontak.html` punya tautan email dan telepon.

```
level-2/
├── index.html
├── projects/
│   ├── index.html
│   └── tugas-akhir/
│       └── index.html
└── kontak.html
```

**Selesai kalau:**
- [x] Dari halaman mana pun, semua tautan menu benar (klik satu per satu).
- [x] Tidak ada tautan yang diawali `/` atau berisi path komputermu.

### Level 3: Tebak hasil, lalu buktikan

Tidak ada kode, jawab di `latihan/jawaban.md`.

Tanpa menjalankan, tulis di `jawaban.md` ke mana tautan berikut menuju kalau ditulis di `level-2/proyek/tugas-akhir/index.html`:

1. `../index.html`
2. `../../kontak.html`
3. `../../proyek/index.html`
4. `index.html#fitur`
5. `/kontak.html` (kapan benar, kapan salah?)

Lalu tambahkan tautan 1–4 ke file itu (buat juga elemen dengan `id="fitur"`) dan klik untuk membuktikan.

**Selesai kalau:**
- [x] Tebakanmu cocok dengan hasil klik.

## Ringkasan

- `<a href="...">teks</a>`. Teks tautan menjelaskan tujuannya.
- Absolute URL untuk website lain, relative URL untuk halaman sendiri.
- `../` naik satu folder, `folder/` masuk folder, `/` mulai dari akar server.
- `target="_blank"` + `rel="noopener noreferrer"` untuk tab baru. `mailto:`, `tel:`, `download` untuk
  tautan khusus.
- Bookmark: `id` di tujuan, `href="#id"` di tautan.

Berikutnya: [Bab 7. Gambar](../bab-07-gambar/materi.md)
