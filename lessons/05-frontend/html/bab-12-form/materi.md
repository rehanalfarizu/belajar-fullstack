# Bab 12. Form

> Prasyarat: [Bab 11](../bab-11-semantik/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Form adalah cara pengunjung **mengirim data**: login, pendaftaran, pencarian, komentar, checkout. HTML
membuat formnya dan mengirim datanya. Yang **menerima dan memproses** data adalah program di server
(PHP/Laravel, Node.js), yang dipelajari nanti. Di bab ini data dikirim ke `httpbin.org`, layanan uji coba
yang menampilkan kembali data yang diterimanya.

## 12.1 Form dasar

Kode: `contoh/01-form-dasar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Form Dasar</title>
</head>
<body>
  <h1>Daftar Anggota</h1>
  <form action="https://httpbin.org/get" method="get">
    <label for="nama">Nama lengkap</label>
    <input type="text" id="nama" name="nama">

    <label for="email">Email</label>
    <input type="email" id="email" name="email">

    <button type="submit">Daftar</button>
  </form>
</body>
</html>
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `<form action="..." method="get">` | Pembungkus form. `action`: ke mana data dikirim. `method`: cara mengirim. |
| `<label for="nama">` | Teks keterangan. `for` harus **sama persis** dengan `id` input pasangannya. |
| `<input type="text" id="nama" name="nama">` | Kotak isian. `id` untuk dihubungkan dengan label, `name` untuk **nama data saat dikirim**. |
| `<button type="submit">` | Tombol kirim. |

**`id` dan `name` sering sama, tapi tugasnya berbeda.** `id` dipakai di halaman (label, CSS). `name`
dipakai saat data dikirim. **Input tanpa `name` tidak ikut terkirim.**

### `method="get"` atau `"post"`

| | GET | POST |
|---|---|---|
| Data dikirim lewat | Alamat (URL): `?nama=Sari&email=...` | Isi permintaan, tidak terlihat di alamat |
| Cocok untuk | Pencarian, filter (boleh di-bookmark) | Login, pendaftaran, upload, apa pun yang mengubah data atau rahasia |

### Hasilnya

Isi nama dan email, klik **Daftar**. Browser pindah ke `httpbin.org/get?nama=...&email=...` yang
menampilkan data yang diterimanya. Perhatikan alamatnya: begitulah data GET dikirim.

Klik teks "Nama lengkap": kursor langsung masuk ke kotak nama. Itu fungsi `label for` (terbukti dalam
percobaan: fokus pindah ke input `nama`). Di HP, area yang bisa disentuh jadi lebih besar.

## 12.2 Jenis input

Kode: `contoh/02-jenis-input.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jenis Input</title>
  <style>
    label { display: block; margin-top: 12px; }
  </style>
</head>
<body>
  <form action="#" method="post">
    <label for="nim">NIM</label>
    <input type="text" id="nim" name="nim" placeholder="contoh: 22.11.4567">

    <label for="sandi">Kata sandi</label>
    <input type="password" id="sandi" name="sandi" autocomplete="new-password">

    <label for="hp">Nomor HP</label>
    <input type="tel" id="hp" name="hp">

    <label for="umur">Umur</label>
    <input type="number" id="umur" name="umur" min="15" max="60">

    <label for="tanggal">Tanggal mulai pinjam</label>
    <input type="date" id="tanggal" name="tanggal">

    <label for="warna">Warna kartu anggota</label>
    <input type="color" id="warna" name="warna" value="#1d4ed8">

    <label for="foto">Foto profil</label>
    <input type="file" id="foto" name="foto" accept="image/*">

    <label for="catatan">Catatan</label>
    <textarea id="catatan" name="catatan" rows="4" cols="40"></textarea>

    <button type="submit">Simpan</button>
    <button type="reset">Kosongkan</button>
  </form>
</body>
</html>
```

### Penjelasan kode

`<style>` hanya membuat setiap label di baris baru supaya rapi.

| `type` | Tampilan dan perilaku |
|---|---|
| `text` | Teks satu baris. `placeholder` adalah contoh isian yang hilang saat mengetik. **Bukan pengganti label.** |
| `password` | Huruf disembunyikan. `autocomplete="new-password"` memberi tahu pengelola sandi bahwa ini sandi baru. |
| `tel` | Di HP, keyboard angka telepon muncul. |
| `number` | Hanya angka, ada tombol naik-turun. `min`, `max` membatasi nilai. |
| `date` | Pemilih tanggal. |
| `color` | Pemilih warna. `value` = warna awal. |
| `file` | Pilih file. `accept="image/*"` membatasi ke gambar. Untuk benar-benar mengirim file, form harus `method="post"` dan `enctype="multipart/form-data"`. |
| `<textarea rows cols>` | Teks banyak baris. Elemen tersendiri, bukan `input`, dan punya tag penutup. |
| `<button type="reset">` | Mengosongkan form. Jarang dipakai, karena mudah terklik tidak sengaja. |

Jenis lain yang perlu kamu kenal: `email`, `url`, `search`, `range`, `time`, `hidden`. Lihat daftar
lengkapnya di MDN.

## 12.3 Pilihan: select, radio, checkbox

Kode: `contoh/03-pilihan.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pilihan</title>
</head>
<body>
  <form action="https://httpbin.org/get" method="get">
    <label for="prodi">Program studi</label>
    <select id="prodi" name="prodi">
      <option value="">-- pilih --</option>
      <option value="if">Informatika</option>
      <option value="si">Sistem Informasi</option>
      <option value="ti">Teknologi Informasi</option>
    </select>

    <fieldset>
      <legend>Jenis anggota</legend>
      <input type="radio" id="mhs" name="jenis" value="mahasiswa" checked>
      <label for="mhs">Mahasiswa</label>
      <input type="radio" id="dosen" name="jenis" value="dosen">
      <label for="dosen">Dosen</label>
    </fieldset>

    <fieldset>
      <legend>Minat bacaan</legend>
      <input type="checkbox" id="novel" name="minat" value="novel">
      <label for="novel">Novel</label>
      <input type="checkbox" id="komik" name="minat" value="komik">
      <label for="komik">Komik</label>
      <input type="checkbox" id="teknologi" name="minat" value="teknologi">
      <label for="teknologi">Teknologi</label>
    </fieldset>

    <button type="submit">Kirim</button>
  </form>
</body>
</html>
```

### Penjelasan kode

**`select`** (dropdown):

- `<select name="prodi">` berisi beberapa `<option>`.
- `value="if"` adalah **yang dikirim**, "Informatika" adalah **yang dilihat** pengunjung.
- Opsi pertama `value=""` sebagai ajakan memilih.

**Radio** (pilih **satu**):

- Semua radio dalam satu kelompok punya **`name` yang sama** (`jenis`). Itulah yang membuat memilih satu
  otomatis membatalkan yang lain.
- `value` berbeda untuk setiap pilihan.
- `checked`: atribut boolean, pilihan awal.

**Checkbox** (pilih **berapa saja**): `name` boleh sama, setiap yang dicentang dikirim.

**`fieldset` + `legend`**: mengelompokkan input yang berhubungan, dengan judul kelompok. Pembaca layar
membacakan "Jenis anggota, Mahasiswa, radio button". Tanpa `legend`, pengguna hanya mendengar
"Mahasiswa" tanpa tahu pertanyaannya.

### Hasilnya (dari percobaan)

Pilih Informatika, biarkan Mahasiswa, centang Novel dan Teknologi, lalu kirim. Alamat tujuan berisi:

```
?prodi=if&jenis=mahasiswa&minat=novel&minat=teknologi
```

Perhatikan: yang terkirim adalah `value`, bukan teks label. `minat` muncul dua kali karena dua checkbox
dicentang. Checkbox yang tidak dicentang **tidak dikirim sama sekali**.

## 12.4 Validasi bawaan browser

Kode: `contoh/04-validasi.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Validasi Form</title>
  <style>
    label { display: block; margin-top: 12px; }
  </style>
</head>
<body>
  <form action="https://httpbin.org/get" method="get">
    <label for="nama">Nama (wajib, 3–50 huruf)</label>
    <input type="text" id="nama" name="nama" required minlength="3" maxlength="50">

    <label for="email">Email (wajib)</label>
    <input type="email" id="email" name="email" required>

    <label for="nim">NIM (format 22.11.4567)</label>
    <input type="text" id="nim" name="nim" required pattern="[0-9]{2}\.[0-9]{2}\.[0-9]{4}"
      title="Format: dua angka, titik, dua angka, titik, empat angka">

    <label for="jumlah">Jumlah buku (1–3)</label>
    <input type="number" id="jumlah" name="jumlah" min="1" max="3" value="1">

    <button type="submit">Pinjam</button>
  </form>
</body>
</html>
```

### Penjelasan kode

| Atribut | Aturan |
|---|---|
| `required` | Wajib diisi |
| `minlength="3"` / `maxlength="50"` | Panjang teks minimal/maksimal. `maxlength` membuat pengunjung tidak bisa mengetik lebih. |
| `type="email"` | Harus berbentuk email |
| `pattern="[0-9]{2}\.[0-9]{2}\.[0-9]{4}"` | Harus cocok dengan pola (*regular expression*): 2 angka, titik, 2 angka, titik, 4 angka. `\.` berarti titik sungguhan. |
| `title="..."` | Penjelasan format, ditampilkan bersama pesan error `pattern` |
| `min="1"` / `max="3"` | Batas angka |

### Hasilnya (dari percobaan di Chromium, pesan dalam bahasa Inggris)

| Isian | Pesan browser |
|---|---|
| Nama dikosongkan | Please fill out this field. |
| Nama "Bu" | Please lengthen this text to 3 characters or more (you are currently using 2 characters). |
| Email "bukan-email" | Please include an '@' in the email address. 'bukan-email' is missing an '@'. |
| NIM "123" | Please match the requested format. |
| Jumlah 5 | Value must be less than or equal to 3. |

Form tidak terkirim selama masih ada yang salah. Bahasa pesannya mengikuti bahasa browser.

**Validasi di browser hanya untuk kenyamanan pengunjung, bukan keamanan.** Siapa pun bisa menghapus
`required` lewat DevTools, lalu mengirim data sembarangan. Server **wajib** memeriksa ulang semua data.

## Kesalahan umum

- Input tanpa `label`, atau memakai `placeholder` sebagai pengganti label.
- `for` dan `id` tidak sama persis.
- Input tanpa `name`, lalu datanya tidak terkirim.
- Radio dalam satu kelompok dengan `name` berbeda, sehingga bisa memilih semuanya.
- Login dengan `method="get"`: password terlihat di alamat dan riwayat browser.
- Menganggap validasi HTML sudah cukup aman.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/03-pilihan.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [ ] Tampilan di browser sama dengan contoh.
- [ ] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Form kontak

File: [`latihan/01-kontak.html`](latihan/01-kontak.html)

Form berisi nama, email, dan pesan (`textarea`), masing-masing dengan `label`. Kirim ke `https://httpbin.org/get` dengan `method="get"`.

**Selesai kalau:**
- [ ] Klik setiap label memindahkan kursor ke inputnya.
- [ ] Ketiga data terlihat di halaman httpbin.

### Level 2: Form pendaftaran UKM

File: [`latihan/02-daftar-ukm.html`](latihan/02-daftar-ukm.html)

Nama, NIM, email, nomor HP, tanggal lahir; program studi (`select`); semester (`number` 1–14); jenis kelamin (radio) dan UKM yang diminati (checkbox, minimal empat), masing-masing dalam `fieldset` + `legend`; alasan bergabung (`textarea`). Kirim ke httpbin dengan GET.

**Selesai kalau:**
- [ ] Semua input punya `label` dan `name`.
- [ ] Radio hanya bisa memilih satu.
- [ ] Data di alamat httpbin sesuai pilihanmu.

### Level 3: Validasi lengkap

File: [`latihan/03-daftar-ukm-validasi.html`](latihan/03-daftar-ukm-validasi.html)

Salin isi form Level 2 ke file ini, lalu tambahkan validasi: semua wajib kecuali alasan; nama 3–60 huruf; NIM sesuai format kampusmu (`pattern` + `title`); nomor HP diawali `08`, 10–13 angka. Uji setiap aturan dengan isian salah dan catat pesan browser di `jawaban.md`. Cari tahu juga kenapa HTML tidak bisa mewajibkan "minimal satu checkbox".

**Selesai kalau:**
- [ ] Setiap aturan menolak isian salah.
- [ ] Kamu bisa menjelaskan kenapa server tetap harus memeriksa.

## Ringkasan

- `form` dengan `action` dan `method`. GET untuk pencarian, POST untuk data rahasia atau yang mengubah.
- Setiap input butuh `label for` = `id`, dan `name` supaya terkirim.
- Radio: `name` sama, pilih satu. Checkbox: pilih berapa saja. `select`: `value` yang dikirim.
- `fieldset` + `legend` untuk kelompok.
- `required`, `minlength`, `pattern`, `min`/`max` untuk validasi. Server tetap wajib memeriksa.

Berikutnya: [Bab 13. Head, SEO, dan viewport](../bab-13-head-seo-viewport/materi.md)
