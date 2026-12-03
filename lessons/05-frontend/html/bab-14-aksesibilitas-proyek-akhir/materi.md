# Bab 14. Aksesibilitas dan Proyek Akhir

> Prasyarat: semua bab sebelumnya. Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

**Aksesibilitas** (sering disingkat *a11y*) artinya website bisa dipakai oleh semua orang, termasuk:

- Tunanetra yang memakai **pembaca layar** (screen reader), aplikasi yang membacakan isi halaman.
- Orang yang tidak bisa memakai mouse dan hanya memakai **keyboard**.
- Orang dengan penglihatan lemah yang memperbesar halaman.
- Kamu sendiri, saat memakai HP dengan satu tangan di bawah terik matahari.

Kabar baiknya: hampir semua aksesibilitas dasar sudah kamu pelajari. Bab ini menggabungkannya.

## 14.1 Halaman yang buruk

Kode: `contoh/01-sebelum.html`

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Halaman</title>
</head>
<body>
  <div style="font-size: 32px; font-weight: bold;">Perpustakaan Kampus</div>
  <div style="font-size: 24px; font-weight: bold;">Katalog</div>
  <img src="gambar/gedung-kecil.svg">
  <p>Untuk info lebih lanjut <a href="../../bab-06-tautan/contoh/halaman/jam-buka.html">klik di sini</a>.</p>
  <form>
    Email <input type="email" name="email">
    <div onclick="alert('dikirim')">Kirim</div>
  </form>
</body>
</html>
```

Halaman ini **tampak** baik-baik saja di layar. Coba gunakan seperti pengguna lain:

1. Taruh mouse di samping. Tekan **Tab** berulang kali. Bisakah kamu sampai ke tombol "Kirim"?
2. Bayangkan pembaca layar membaca halaman ini. Apa yang dibacakan untuk gambar? Untuk tautan?

Hasil percobaan tes Tab: fokus berpindah ke tautan "klik di sini", lalu ke input email, lalu keluar dari
halaman dan kembali lagi ke tautan. "Kirim" **tidak pernah** mendapat fokus.

### Penjelasan masalah

| No. | Kode | Masalah | Siapa yang dirugikan |
|---|---|---|---|
| 1 | `<html>` tanpa `lang` | Pembaca layar tidak tahu bahasanya, bisa membaca teks Indonesia dengan logat Inggris | Pengguna pembaca layar |
| 2 | Tanpa meta viewport | Tampil kecil di HP | Pengguna HP |
| 3 | `<title>Halaman</title>` | Tidak menjelaskan apa-apa di tab dan hasil pencarian | Semua orang, mesin pencari |
| 4 | `div` dengan huruf besar sebagai judul | Tampak seperti judul, tapi tidak ada `h1`/`h2`. Pengguna pembaca layar sering berpindah antar-judul, dan di halaman ini tidak ada judul sama sekali. | Pengguna pembaca layar, mesin pencari |
| 5 | `img` tanpa `alt` | Pembaca layar membacakan nama file, atau melewatinya | Pengguna pembaca layar |
| 6 | Tautan "klik di sini" | Tidak menjelaskan tujuan | Pengguna pembaca layar (yang sering mendengarkan daftar tautan saja) |
| 7 | Input tanpa `label` | Pembaca layar hanya menyebut "edit text", tanpa tahu isinya apa | Pengguna pembaca layar |
| 8 | `div onclick` sebagai tombol | **Tidak bisa dijangkau dengan Tab** dan tidak bisa ditekan dengan Enter. Pembaca layar tidak tahu itu tombol. | Pengguna keyboard dan pembaca layar |
| 9 | `form` tanpa `action`/`method` dan tanpa tombol kirim | Data tidak terkirim dengan benar | Semua orang |

Pemeriksa `html-validate` menemukan sebagian masalah ini secara otomatis: `lang` yang hilang, `img`
tanpa `alt`, dan form tanpa tombol kirim. Masalah lain (judul palsu, "klik di sini", `div` sebagai
tombol) hanya bisa ditemukan dengan **memahami** HTML. Alat bantu tidak cukup.

## 14.2 Halaman yang sudah diperbaiki

Kode: `contoh/02-sesudah.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Katalog | Perpustakaan Kampus</title>
</head>
<body>
  <header>
    <h1>Perpustakaan Kampus</h1>
  </header>
  <main>
    <h2>Katalog</h2>
    <img src="gambar/gedung-kecil.svg" alt="Gedung perpustakaan tampak depan" width="400" height="400" style="width: 200px; height: auto;">
    <p>Lihat <a href="../../bab-06-tautan/contoh/halaman/jam-buka.html">jam buka perpustakaan</a>.</p>
    <form action="#" method="post">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" required>
      <button type="submit">Kirim</button>
    </form>
  </main>
</body>
</html>
```

### Penjelasan perbaikan

| No. | Sebelum | Sesudah |
|---|---|---|
| 1–3 | Tanpa `lang`, tanpa viewport, judul "Halaman" | `lang="id"`, meta viewport, `title` yang jelas |
| 4 | `div` besar | `header` + `h1`, `main` + `h2` |
| 5 | `img` tanpa `alt` | `alt="Gedung perpustakaan tampak depan"` + `width`/`height` |
| 6 | "klik di sini" | "jam buka perpustakaan" |
| 7 | Teks "Email" lepas | `<label for="email">` |
| 8 | `div onclick` | `<button type="submit">`: otomatis bisa di-Tab, ditekan dengan Enter atau Spasi, dan dikenali sebagai tombol |
| 9 | Form tanpa tujuan | `action`, `method`, dan `required` |

Ulangi tes Tab. Hasil percobaan: fokus berpindah ke tautan "jam buka perpustakaan", input email, lalu
tombol Kirim.

Aturan emas: **pakai elemen HTML sesuai fungsinya.** Tombol pakai `button`, tautan pakai `a`, judul
pakai `h1`–`h6`. Elemen asli sudah membawa aksesibilitas secara gratis. `div` tidak.

## 14.3 Daftar periksa aksesibilitas dasar

Pakai daftar ini untuk setiap halaman yang kamu buat:

- [ ] `<html lang="id">`, meta viewport, `title` yang jelas.
- [ ] Satu `h1`, heading berurutan tanpa melompat.
- [ ] Elemen semantik: `header`, `nav`, `main`, `footer`.
- [ ] Semua `img` punya `alt` (kosong untuk hiasan).
- [ ] Teks tautan menjelaskan tujuan.
- [ ] Semua input punya `label`. Kelompok radio/checkbox memakai `fieldset` + `legend`.
- [ ] Semua yang bisa diklik adalah `a` atau `button`.
- [ ] Seluruh halaman bisa dipakai hanya dengan keyboard (Tab, Shift+Tab, Enter, Spasi).
- [ ] Tabel data memakai `th` dengan `scope`.
- [ ] Video punya `controls`, iframe punya `title`.
- [ ] `npx html-validate` bersih.

Alat tambahan: Chrome DevTools → **Lighthouse** → centang *Accessibility* → **Analyze page load**.
Lighthouse memberi skor dan daftar masalah.

## Kesalahan umum

- Menganggap aksesibilitas hanya untuk "sebagian kecil pengguna". Semua orang pernah berada dalam
  keadaan terbatas: tangan sibuk, layar silau, koneksi lambat.
- Mengandalkan alat otomatis saja.
- Membuat tombol dari `div` atau `span`.
- Menyampaikan informasi hanya dengan warna ("yang merah wajib diisi").

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Level 1: Perbaiki halaman

File: [`latihan/01-perbaiki.html`](latihan/01-perbaiki.html)

File ini salinan `contoh/01-sebelum.html`. **Tanpa melihat** `contoh/02-sesudah.html`, perbaiki semua masalah di tabel 14.1. Baru setelah selesai, bandingkan.

**Selesai kalau:**
- [ ] Semua elemen interaktif bisa dicapai dengan Tab.
- [ ] Validator bersih.
- [ ] Lighthouse Accessibility 100.

### Level 2: Audit halaman sendiri

Tidak ada kode, jawab di `latihan/jawaban.md`.

Ambil tiga halaman dari latihan sebelumnya (misalnya `kelas-html/bab-11-semantik/latihan/02-blog.html`, `kelas-html/bab-12-form/latihan/02-daftar-ukm.html`, `kelas-html/bab-09-tabel/latihan/03-jadwal.html`). Periksa dengan daftar 14.3 dan Lighthouse. Catat masalah dan perbaikannya di `jawaban.md`, lalu perbaiki filenya.

**Selesai kalau:**
- [ ] Ketiga halaman lolos semua butir daftar periksa.

### Level 3: Proyek akhir: website perpustakaan mini

File: [`latihan/proyek-akhir/index.html`](../../../../projects/beginner/perpustakaan-html/index.html), [`latihan/proyek-akhir/katalog.html`](../../../../projects/beginner/perpustakaan-html/katalog.html), [`latihan/proyek-akhir/buku/laskar-pelangi.html`](../../../../projects/beginner/perpustakaan-html/buku/laskar-pelangi.html), [`latihan/proyek-akhir/pinjam.html`](../../../../projects/beginner/perpustakaan-html/pinjam.html), [`latihan/proyek-akhir/tentang.html`](../../../../projects/beginner/perpustakaan-html/tentang.html)

Folder `proyek-akhir/` sudah berisi lima halaman kosong:

```
proyek-akhir/
├── index.html                 beranda: perkenalan, buku unggulan (figure), video tur
├── katalog.html               tabel minimal 8 buku (caption, thead/tbody, scope)
├── buku/laskar-pelangi.html   detail buku: gambar, sinopsis, details untuk FAQ
├── pinjam.html                form peminjaman dengan validasi
└── tentang.html               jam buka, peta (iframe), kontak (mailto, tel)
```

Syarat: `head` lengkap dan `title` berbeda di setiap halaman; `header` + `nav` yang sama di semua halaman dengan `aria-current="page"`; `main`; `footer`; relative URL yang benar (termasuk dari `buku/`); lolos daftar periksa 14.3. Commit setiap selesai satu halaman.

**Selesai kalau:**
- [ ] `npx html-validate` bersih untuk seluruh folder.
- [ ] Lighthouse Accessibility 100 dan SEO ≥ 90.
- [ ] Bisa dijelajahi hanya dengan keyboard.
- [ ] Kamu bisa menjelaskan setiap baris tanpa catatan.

## Ringkasan

- Aksesibilitas: website bisa dipakai siapa pun, dengan cara apa pun.
- Sebagian besar didapat gratis dengan memakai elemen sesuai fungsinya.
- Uji dengan keyboard, validator, dan Lighthouse. Alat otomatis tidak menemukan semua masalah.

## Selesai, lalu apa?

Kamu sudah memegang seluruh dasar HTML. Langkah berikutnya:

1. Kerjakan [Bab 15. Proyek latihan](../bab-15-proyek-latihan/materi.md): 10 halaman yang menggabungkan semua bab.
2. Kerjakan [Bab 16. Proyek mandiri](../../../../projects/beginner/html-mandiri/materi.md): website untuk usaha nyata.
3. Lanjut ke [Kelas CSS](../../css/README.md), untuk membuat proyek akhirmu tampil menarik.

Kembali ke [daftar bab](../README.md).
