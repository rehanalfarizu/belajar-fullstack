# Bab 2. Kerangka Dokumen dan Hello World

> Prasyarat: [Bab 1](../bab-01-web-dan-html/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 2.1 Hello World paling sederhana

Saat belajar alat atau bahasa baru, pemrogram biasa membuat contoh pertama
yang menampilkan "Hello World". Sapaan "Halo, dunia!" ini membantu memastikan
lingkungan siap menjalankan contoh sederhana.

Kode: `contoh/01-hello-world-minimal.html`

```html
<html>
<body>
  Hello World
</body>
</html>
```

### Penjelasan kode

- `<html>` ... `</html>`: pembungkus seluruh dokumen HTML.
- `<body>` ... `</body>`: bagian yang **ditampilkan** di halaman. Teks, gambar, dan tautan ditaruh di
  sini.
- `Hello World`: teks biasa di dalam `body`, langsung ditampilkan browser.

### Cara menjalankan

1. Buat file `hello.html` di folder `latihan/` bab ini, ketik kode di atas, simpan.
2. Klik kanan file di VS Code → **Open with Live Server**.
3. Browser menampilkan tulisan "Hello World".

Kode ini memang tampil, karena browser sangat pemaaf. Tapi kode ini **tidak lengkap**: pemeriksa HTML
melaporkan bahwa `<html>` tidak punya atribut `lang` dan tidak punya bagian `<head>`. Halaman seperti ini
bisa tampil aneh untuk huruf seperti "é" atau emoji, terlihat kecil di HP, dan tidak punya judul di tab.
Mulai sekarang, pakai kerangka lengkap di bawah.

## 2.2 Kerangka lengkap HTML5

Kode: `contoh/02-kerangka-lengkap.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello World</title>
</head>
<body>
  <h1>Hello World</h1>
  <p>Ini halaman HTML pertamaku.</p>
</body>
</html>
```

### Penjelasan kode baris demi baris

| Baris | Arti |
|---|---|
| `<!DOCTYPE html>` | Memberi tahu browser bahwa ini dokumen HTML modern (HTML5). Selalu baris pertama. Bukan tag, jadi tidak ditutup. |
| `<html lang="id">` | Pembungkus dokumen. `lang="id"` memberi tahu bahwa bahasa halamannya Bahasa Indonesia. Dipakai pembaca layar (untuk tunanetra), mesin pencari, dan fitur terjemahan browser. |
| `<head>` | Bagian **informasi tentang halaman**, tidak ditampilkan di isi halaman. |
| `<meta charset="UTF-8">` | Pengodean huruf. UTF-8 bisa menampilkan semua huruf dan emoji. Taruh paling atas di `head`. |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | Supaya halaman menyesuaikan lebar layar HP (dibahas detail di bab 13). |
| `<title>Hello World</title>` | Judul yang tampil di **tab browser**, bookmark, dan hasil pencarian Google. |
| `<body>` | Bagian yang ditampilkan di layar. |
| `<h1>`, `<p>` | Judul utama dan paragraf (bab 3). |

Menuliskan kerangka ini berulang-ulang cepat membosankan. Di VS Code, ketik `!` di file `.html` kosong
lalu tekan **Tab** atau **Enter**: VS Code membuatkan kerangka lengkap. Ubah `lang="en"` menjadi
`lang="id"`.

### Hasilnya

Tab browser bertuliskan "Hello World". Halaman menampilkan judul besar "Hello World" dan satu paragraf.

## 2.3 Penamaan file dan folder

Nama file HTML akan menjadi bagian dari alamat (URL), misalnya `https://contoh.id/jam-buka.html`.
Karena itu pakai aturan yang aman untuk URL:

| Aturan | Benar | Hindari |
|---|---|---|
| Huruf kecil semua | `jam-buka.html` | `Jam-Buka.html` |
| Tanpa spasi, pakai `-` | `halaman-login.html` | `halaman login.html` |
| Tanpa karakter aneh | `profil-saya.html` | `profil&saya!.html` |
| Halaman utama folder | `index.html` | `home-utama-baru.html` |

Kenapa huruf kecil? Server di internet biasanya memakai Linux, yang membedakan huruf besar dan kecil.
`Foto.png` dan `foto.png` adalah dua file berbeda. Di laptopmu (Windows/Mac) keduanya mungkin dianggap
sama, sehingga kesalahan baru ketahuan setelah website online.

`index.html` istimewa: saat seseorang membuka sebuah folder (misalnya `https://contoh.id/`), server
mengirim `index.html` di folder itu.

## Kesalahan umum

- Lupa `<!DOCTYPE html>` di baris pertama.
- Menaruh konten yang ingin ditampilkan di dalam `<head>`.
- Lupa `<meta charset="UTF-8">`, lalu huruf seperti "é" tampil sebagai simbol aneh (dalam percobaan:
  `Café` menjadi `CafÃ©`).
- Nama file dengan spasi atau huruf besar.
- Membuka file dengan klik dua kali, lalu bingung kenapa ada fitur yang tidak bekerja. Pakai Live Server.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Level 1: Ketik ulang kerangka

File: [`latihan/01-ketik-ulang.html`](latihan/01-ketik-ulang.html)

Ketik ulang `contoh/02-kerangka-lengkap.html` **tanpa menyalin** (boleh melihat). Ubah judul tab menjadi namamu, `h1` menjadi "Halo, saya [nama]", dan paragrafnya menjadi satu kalimat tentang dirimu.

**Selesai kalau:**
- [x] Tab browser menampilkan namamu.
- [x] Ada `<!DOCTYPE html>`, `lang="id"`, `meta charset`, dan `meta viewport`.

### Level 2: Kerangka dari ingatan

File: [`latihan/02-tentang.html`](latihan/02-tentang.html)

Tutup semua contoh. Tulis kerangka lengkap **dari ingatan**: judul tab "Tentang Saya", satu `h1`, dan dua paragraf. Setelah selesai, baru cocokkan dengan contoh.

**Selesai kalau:**
- [x] Kerangka ditulis tanpa melihat, maksimal dua kesalahan kecil.
- [x] Halaman tampil benar di Live Server.

### Level 3: Cari tahu sendiri

File: [`latihan/03-charset.html`](latihan/03-charset.html)

1. Di file ini tulis halaman berisi `Café ☕ 📚` **tanpa** `<meta charset>`. Baca bagian 2.2 dan kesalahan umum soal charset di materi, lalu jelaskan di `jawaban.md` kenapa tanpa charset teks bisa menjadi `CafÃ© â˜• ðŸ“š`, dan kenapa masalah ini bisa tidak terlihat di Live Server tapi muncul di hosting.
2. Buat file `Profil.html` (huruf P besar), lalu buka alamatnya di browser dengan huruf kecil (`.../profil.html`). Catat hasilnya di `jawaban.md` dan jelaskan kenapa server Linux bisa memberi hasil berbeda.

**Selesai kalau:**
- [x] Kedua percobaan dijalankan dan dijelaskan.

## Ringkasan

- `body` = yang ditampilkan, `head` = informasi tentang halaman.
- Kerangka wajib: `<!DOCTYPE html>`, `<html lang="id">`, `meta charset`, `meta viewport`, `title`.
- `!` + Tab di VS Code membuat kerangka otomatis.
- Nama file: huruf kecil, tanpa spasi, `index.html` untuk halaman utama folder.

Berikutnya: [Bab 3. Heading, paragraf, dan spasi](../bab-03-heading-paragraf-spasi/materi.md)
