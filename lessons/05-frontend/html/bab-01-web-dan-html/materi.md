# Bab 1. Web dan HTML

> Prasyarat: bisa memakai komputer, memasang aplikasi, dan membuka website.
> Kode contoh ada di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 1.1 Internet bukan web

**Internet** adalah jaringan yang menghubungkan jutaan komputer di seluruh dunia. Lewat internet,
komputer bisa saling mengirim data: email, chat, game online, dan juga website.

**Web** adalah salah satu layanan yang berjalan di atas internet: kumpulan halaman berisi teks, gambar,
video, dan tautan, yang disimpan di komputer yang terus menyala dan terhubung ke internet.

Analogi: internet adalah jalan raya, web adalah salah satu jenis kendaraan yang lewat di jalan itu.
WhatsApp dan email juga memakai jalan yang sama, tapi bukan web.

## 1.2 Siapa melakukan apa

```
  Kamu                         Internet                      Komputer pemilik website
┌──────────────┐   1. minta halaman   ┌────────────────────────┐
│ Web browser  │ ───────────────────► │ Web server             │
│ (Chrome)     │ ◄─────────────────── │ menyimpan file HTML,   │
└──────────────┘   2. kirim HTML,     │ CSS, gambar, video     │
  3. menggambar      CSS, gambar      └────────────────────────┘
     halaman
```

| Istilah | Artinya | Contoh |
|---|---|---|
| **Web server** | Aplikasi di komputer pemilik website yang menyimpan dan mengirim file website | Nginx, Apache, Live Server (untuk latihan) |
| **Web browser** | Aplikasi di komputermu yang meminta halaman lalu menggambarnya | Chrome, Firefox, Safari |
| **IP address** | Alamat angka sebuah komputer di internet | `172.217.194.94` |
| **Domain** | Nama yang mudah diingat untuk IP address | `google.com`, `amikom.ac.id` |
| **Web hosting** | Perusahaan yang menyewakan komputer (server) untuk menyimpan website | Penyedia hosting lokal maupun luar negeri |

Saat kamu mengetik nama domain, komputer tetap mencari IP address-nya dulu (lewat layanan bernama DNS),
baru menghubungi server tersebut. Domain hanya memudahkan manusia.

Web server mengirim "bahan mentah": kode HTML, CSS, JavaScript, gambar. **Browser** yang mengubah bahan
mentah itu menjadi tampilan yang bisa kamu baca.

## 1.3 Apa itu HTML

**HTML** (*HyperText Markup Language*) adalah bahasa untuk menyusun **isi dan struktur** halaman web:
ini judul, ini paragraf, ini gambar, ini tautan.

Tiga bahasa yang bekerja sama di setiap website:

| Bahasa | Mengatur | Analogi rumah |
|---|---|---|
| **HTML** | Isi dan struktur | Dinding, pintu, ruangan |
| **CSS** | Tampilan: warna, ukuran, posisi | Cat, dekorasi |
| **JavaScript** | Perilaku dan interaksi | Listrik, saklar, bel |

Kelas ini fokus ke HTML. CSS dan JavaScript dipelajari setelahnya.

### Melihat HTML website lain

Buka website apa saja, klik kanan di halaman → **View Page Source** (atau tekan `Ctrl+U`, di Mac
`Cmd+Option+U`). Yang muncul adalah kode HTML yang dikirim server ke browsermu. Semua website yang kamu
kunjungi dibangun dari kode seperti itu.

## 1.4 Tag, elemen, dan atribut

Kode: `contoh/01-tag-elemen-atribut.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tag, Elemen, dan Atribut</title>
</head>
<body>
  <!-- Elemen biasa: tag pembuka + isi + tag penutup -->
  <p>Halo, saya sedang belajar HTML.</p>

  <!-- Elemen dengan atribut: href memberi tahu tujuan tautan -->
  <a href="https://developer.mozilla.org/id/">Dokumentasi MDN</a>

  <!-- Void element: tidak punya isi, tidak punya tag penutup -->
  <br>
  <img src="kotak.svg" alt="Kotak abu-abu contoh" width="120" height="60">
</body>
</html>
```

### Penjelasan kode

**Tag** adalah perintah HTML yang ditulis di antara tanda `<` dan `>`.

```html
<p>Halo, saya sedang belajar HTML.</p>
```

| Bagian | Nama | Arti |
|---|---|---|
| `<p>` | Tag pembuka | "Mulai paragraf di sini" |
| `Halo, saya sedang belajar HTML.` | Isi (konten) | Yang ditampilkan |
| `</p>` | Tag penutup | Sama dengan tag pembuka, ditambah `/` |
| Seluruhnya | **Elemen** | Tag pembuka + isi + tag penutup |

**Atribut** adalah informasi tambahan untuk sebuah elemen. Atribut ditulis **di dalam tag pembuka**,
dengan bentuk `nama="nilai"`:

```html
<a href="https://developer.mozilla.org/id/">Dokumentasi MDN</a>
```

- `a` adalah tag untuk tautan (*anchor*).
- `href` adalah nama atribut: alamat tujuan tautan.
- `"https://developer.mozilla.org/id/"` adalah nilai atribut, selalu di dalam tanda kutip.
- `Dokumentasi MDN` adalah teks yang diklik.

**Void element** adalah elemen yang tidak punya isi, sehingga tidak punya tag penutup:

```html
<br>
<img src="kotak.svg" alt="Kotak abu-abu contoh" width="120" height="60">
```

- `<br>` membuat baris baru. Tidak ada yang perlu "dibungkus", jadi tidak ada `</br>`.
- `<img>` menampilkan gambar. Isinya diambil dari atribut `src`, bukan dari teks di dalam tag.
  Satu elemen boleh punya banyak atribut, dipisah spasi.
- Kamu mungkin melihat `<br/>` atau `<img ... />` di kode orang lain. Itu juga diterima, tapi tidak
  wajib di HTML.

**Komentar** `<!-- ... -->` adalah catatan untuk programmer. Browser tidak menampilkannya (bab 3).

### Aturan penulisan

- HTML **tidak membedakan huruf besar dan kecil**: `<P>` sama dengan `<p>`. Tapi kebiasaan yang dipakai
  hampir semua orang adalah **huruf kecil**.
- Elemen boleh **bersarang** (elemen di dalam elemen), dan harus ditutup dengan urutan terbalik:
  `<p><strong>penting</strong></p>` benar, `<p><strong>penting</p></strong>` salah.

## Kesalahan umum

- Lupa tag penutup, sehingga semua teks setelahnya ikut terpengaruh.
- Menulis atribut di tag penutup (`</a href="...">`). Atribut hanya di tag pembuka.
- Lupa tanda kutip pada nilai atribut yang mengandung spasi.
- Mengira internet dan web adalah hal yang sama.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/01-tag-elemen-atribut.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [x] Tampilan di browser sama dengan contoh.
- [x] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Kenali bagian-bagiannya

Tidak ada kode, jawab di `latihan/jawaban.md`.

Untuk baris di bawah, sebutkan tag pembuka, tag penutup, isi, nama atribut, dan nilai atribut. Lalu sebutkan dua contoh void element. Jawab di `jawaban.md`.

```html
<a href="https://amikom.ac.id" title="Situs kampus">Universitas Amikom</a>
```

**Selesai kalau:**
- [ ] Kamu bisa menunjuk kelima bagian tanpa melihat materi.

### Level 2: Lihat kode website sungguhan

Tidak ada kode, jawab di `latihan/jawaban.md`.

Buka website kampusmu → klik kanan → **View Page Source**. Salin ke `jawaban.md`: satu elemen `<a>` dengan `href`-nya, satu elemen `<img>` dengan `src` dan `alt`-nya (kalau ada), dan teks di dalam `<title>`.

**Selesai kalau:**
- [ ] Ketiga potongan kode tersalin.
- [ ] Kamu bisa menjelaskan arti setiap atributnya.

### Level 3: Cari dan perbaiki kesalahan

File: [`latihan/03-cari-kesalahan.html`](latihan/03-cari-kesalahan.html)

File ini berisi kode dengan **empat kesalahan** (ditambah satu kebiasaan yang kurang baik). Temukan dan perbaiki langsung di file. Tulis daftar kesalahannya di `jawaban.md`.

**Selesai kalau:**
- [ ] Keempat kesalahan ditemukan dan diperbaiki.
- [ ] `npx html-validate` untuk file ini tidak melaporkan error.

## Ringkasan

- Internet adalah jaringannya, web adalah salah satu layanan di atasnya.
- Browser meminta halaman, server mengirim HTML/CSS/gambar, lalu browser menggambarnya.
- HTML = isi dan struktur, CSS = tampilan, JavaScript = perilaku.
- Elemen = tag pembuka + isi + tag penutup. Atribut ada di tag pembuka. Void element tidak punya isi.

Berikutnya: [Bab 2. Kerangka dokumen](../bab-02-kerangka-dokumen/materi.md)
