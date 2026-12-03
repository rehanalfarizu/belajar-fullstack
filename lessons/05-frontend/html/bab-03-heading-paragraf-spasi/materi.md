# Bab 3. Heading, Paragraf, Spasi, dan Komentar

> Prasyarat: [Bab 2](../bab-02-kerangka-dokumen/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 3.1 Heading

Heading adalah judul untuk bagian-bagian tulisan, seperti judul bab dan subbab di buku atau di Microsoft
Word. HTML punya enam tingkat: `h1` (paling penting) sampai `h6` (paling kecil).

Kode: `contoh/01-heading.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Heading</title>
</head>
<body>
  <h1>Panduan Perpustakaan Kampus</h1>

  <h2>Cara Meminjam Buku</h2>
  <h3>Syarat</h3>
  <h3>Langkah-langkah</h3>

  <h2>Cara Mengembalikan Buku</h2>
  <h3>Denda Keterlambatan</h3>
  <h4>Pengecualian saat libur semester</h4>
  <h5>Heading tingkat 5</h5>
  <h6>Heading tingkat 6 (paling kecil)</h6>
</body>
</html>
```

### Penjelasan kode

- `<h1>`: judul utama halaman. **Satu halaman, satu `h1`**, isinya topik halaman itu.
- `<h2>`: bagian besar di bawah `h1` ("Cara Meminjam Buku", "Cara Mengembalikan Buku").
- `<h3>`: subbagian di dalam `h2` ("Syarat", "Langkah-langkah").
- `<h4>` sampai `<h6>`: tingkat yang lebih dalam lagi. Jarang dipakai.

Bayangkan heading sebagai daftar isi:

```
Panduan Perpustakaan Kampus          (h1)
├── Cara Meminjam Buku               (h2)
│   ├── Syarat                       (h3)
│   └── Langkah-langkah              (h3)
└── Cara Mengembalikan Buku          (h2)
    └── Denda Keterlambatan          (h3)
        └── Pengecualian ...         (h4)
```

### Hasilnya

Browser menampilkan heading dengan huruf tebal, makin kecil dari `h1` ke `h6`.

**Penting:** pilih heading berdasarkan **tingkatnya di struktur**, bukan ukurannya. Kalau ingin teks
besar, ukurannya diatur dengan CSS. Jangan memakai `h4` hanya karena "ukurannya pas", dan jangan
melompat dari `h2` ke `h4`. Mesin pencari dan pembaca layar membaca struktur heading untuk memahami isi
halaman.

## 3.2 Paragraf dan cara browser memperlakukan spasi

Kode: `contoh/02-paragraf-dan-spasi.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Paragraf dan Spasi</title>
</head>
<body>
  <p>Perpustakaan buka setiap hari kerja.</p>
  <p>Paragraf kedua selalu dimulai di baris baru.</p>

  <p>
    Kalimat ini          punya banyak spasi,
    dan juga
    enter di tengahnya.
  </p>
</body>
</html>
```

### Penjelasan kode

- `<p>` ... `</p>`: satu paragraf. Setiap paragraf otomatis dimulai di baris baru dan diberi jarak dari
  paragraf lain.
- Paragraf ketiga sengaja ditulis dengan banyak spasi dan beberapa enter.

### Hasilnya (mengejutkan)

Hasil percobaan di browser, paragraf ketiga tampil sebagai:

```
Kalimat ini punya banyak spasi, dan juga enter di tengahnya.
```

Browser **meringkas** spasi dan enter di dalam teks: berapa pun spasi, tab, atau enter berturut-turut
dianggap **satu spasi**. Jadi enter di kode tidak membuat baris baru di tampilan. Inilah sebabnya kamu
bebas merapikan kode dengan indentasi tanpa mengubah tampilan.

Kalau benar-benar butuh baris baru di dalam paragraf, pakai `<br>`. Kalau butuh paragraf baru, pakai
`<p>` baru. Kalau ingin teks tampil **persis** seperti diketik (misalnya potongan kode program), pakai
`<pre>` (bab 4).

## 3.3 Baris baru, garis pemisah, dan komentar

Kode: `contoh/03-br-hr-komentar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Br, Hr, dan Komentar</title>
</head>
<body>
  <h1>Alamat Perpustakaan</h1>
  <p>
    Gedung 4, Lantai 2<br>
    Jl. Ring Road Utara<br>
    Yogyakarta
  </p>

  <hr>

  <!-- Jam buka diperbarui setiap awal semester -->
  <p>Buka pukul 08.00–16.00.</p>
</body>
</html>
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `<br>` | *Break line*: pindah baris di dalam paragraf yang sama. Void element. Cocok untuk alamat atau puisi, di mana baris baru memang bagian dari isi. |
| `<hr>` | *Horizontal rule*: garis horizontal sebagai pemisah topik. Void element. |
| `<!-- ... -->` | Komentar: catatan untuk programmer, tidak ditampilkan. Semua di dalamnya diabaikan browser, termasuk tag. |

### Hasilnya

Alamat tampil dalam tiga baris, ada garis horizontal di bawahnya, dan komentar tidak terlihat di halaman.
Tapi komentar **tetap bisa dibaca** siapa pun lewat View Page Source. Jangan pernah menulis password atau
catatan rahasia di komentar HTML.

Jangan pakai `<br><br><br>` berkali-kali untuk membuat jarak. Jarak diatur dengan CSS.

## Kesalahan umum

- Lebih dari satu `h1`, atau `h1` dipakai hanya karena ingin teks besar.
- Melompat tingkat heading (`h2` langsung ke `h4`).
- Mengira enter di kode akan menjadi baris baru di tampilan.
- Memakai banyak `<br>` untuk membuat jarak.
- Menulis informasi rahasia di komentar.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/01-heading.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [x] Tampilan di browser sama dengan contoh.
- [x] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Resep

File: [`latihan/01-resep.html`](latihan/01-resep.html)

Resep masakan favoritmu: `h1` nama masakan, satu paragraf pembuka, lalu `h2` "Bahan" dan `h2` "Cara Membuat" masing-masing dengan paragraf. Tambahkan satu komentar berisi tanggal hari ini.

**Selesai kalau:**
- [x] Hanya ada satu `h1`, kedua `h2` berada di bawahnya.
- [x] Komentar tidak tampil di halaman.

### Level 2: Organisasi kampus

File: [`latihan/02-organisasi.html`](latihan/02-organisasi.html)

Tentang organisasi kampus yang pernah kamu ikuti. `h1` nama organisasi; `h2` "Tentang", "Kepengurusan", dan "Kontak". Di Kepengurusan: dua `h3` (dua periode) masing-masing dengan paragraf. Di Kontak: alamat tiga baris dengan `<br>`. Pisahkan Kontak dengan `<hr>`.

**Selesai kalau:**
- [x] Heading tidak melompat (h1 → h2 → h3).
- [x] Alamat tampil tiga baris dalam satu paragraf.
- [x] Kalau semua enter di file dihapus, tampilan tetap sama (coba!).

### Level 3: Tebak dulu, baru jalankan

File: [`latihan/03-tebak.html`](latihan/03-tebak.html)

File ini sudah berisi kode. **Jangan dibuka di browser dulu.** Tulis tebakanmu di `jawaban.md`: berapa paragraf yang tampil dan apa isi baris-barisnya? Baru setelah itu jalankan dan bandingkan.

**Selesai kalau:**
- [x] Tebakanmu benar, atau kamu bisa menjelaskan kenapa salah.

## Ringkasan

- `h1`–`h6` membentuk struktur, bukan ukuran. Satu `h1` per halaman, tanpa melompat tingkat.
- `p` untuk paragraf. Browser meringkas spasi dan enter menjadi satu spasi.
- `br` untuk baris baru di dalam isi, `hr` untuk pemisah topik.
- Komentar tidak tampil, tapi tetap terlihat di View Page Source.

Berikutnya: [Bab 4. Format teks, entity, dan emoji](../bab-04-format-teks-entity-emoji/materi.md)
