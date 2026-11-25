# Kunci Bab 2. Kerangka Dokumen

[Kembali ke materi](materi.md)

## Level 1 dan Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tentang Saya</title>
</head>
<body>
  <h1>Halo, saya Rehan</h1>
  <p>Saya mahasiswa Informatika yang sedang belajar menjadi web developer.</p>
  <p>Saya mulai belajar HTML karena ingin membuat website portofolio sendiri.</p>
</body>
</html>
```

Kesalahan kecil yang sering terjadi saat menulis dari ingatan: lupa `lang`, salah ketik `charset`
(`UTF8` tanpa tanda hubung masih dikenali browser, tapi tulis `UTF-8`), atau lupa `initial-scale` di
viewport. Kalau kamu ingat urutan **doctype → html → head (charset, viewport, title) → body**, sisanya
mudah.

## Level 3

### 1. Huruf aneh tanpa `meta charset`

File disimpan VS Code dalam **UTF-8**. Dalam UTF-8, satu huruf bisa disimpan sebagai lebih dari satu
byte: `é` disimpan sebagai 2 byte, `☕` 3 byte, `📚` 4 byte.

Kalau browser tidak diberi tahu bahwa file itu UTF-8 (tidak ada `meta charset`, dan server juga tidak
menyebutkannya), browser menebak dengan pengodean lama yang menganggap **1 byte = 1 huruf** (untuk
halaman berbahasa Barat biasanya windows-1252). Akibatnya 2 byte `é` dibaca sebagai 2 huruf: `Ã` dan `©`.
Itulah `CafÃ©`. Emoji yang 3–4 byte menjadi 3–4 huruf aneh.

Kenapa tidak terlihat di laptop? Informasi pengodean bisa datang dari dua tempat: `meta charset` di
HTML, atau header `Content-Type: text/html; charset=UTF-8` yang dikirim server. Live Server (dan banyak
server pengembangan) sudah mengirim header itu, jadi halaman tampil benar walaupun `meta charset` lupa
ditulis. Hosting lain bisa saja tidak mengirimnya, dan masalah baru muncul setelah online. Karena itu
selalu tulis `meta charset`.

### 2. `Profil.html` dibuka sebagai `profil.html`

- **Windows dan Mac** (pengaturan bawaan): sistem filenya tidak membedakan huruf besar dan kecil, jadi
  `profil.html` menemukan `Profil.html`, dan halaman terbuka.
- **Linux** (dipakai sebagian besar server): `Profil.html` dan `profil.html` adalah dua file berbeda.
  Server mencari `profil.html`, tidak menemukannya, lalu mengirim **404 Not Found**.

Hasil di komputermu tergantung sistem operasinya. Itulah kenapa nama file selalu huruf kecil.
