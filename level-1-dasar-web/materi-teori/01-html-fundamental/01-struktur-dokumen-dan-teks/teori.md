# Struktur Dokumen dan Teks: Kerangka Halaman Web

> Waktu baca: 20 menit. Buka VS Code dan browser berdampingan, ketik contohnya.

## Kenapa ini penting

HTML adalah **kerangka** halaman. CSS mengatur tampilan, JavaScript mengatur perilaku,
tapi keduanya menempel pada kerangka HTML. Kerangka yang berantakan membuat CSS susah
diatur, JavaScript susah menemukan elemen, mesin pencari susah memahami isi halaman, dan
pengguna pembaca layar (tunanetra) tersesat.

Di React dan Vue nanti, kamu tetap menulis HTML (di dalam JSX atau template). Jadi
kebiasaan menulis HTML yang benar terbawa sampai akhir.

## Analogi: rumah

- **HTML** = rangka rumah: dinding, pintu, kamar.
- **CSS** = cat, perabot, dekorasi.
- **JavaScript** = listrik dan saklar: yang membuat sesuatu bisa dinyalakan.

Rumah tanpa cat masih rumah. Cat tanpa dinding tidak ada artinya. Karena itu HTML ditulis
lebih dulu, dan harus masuk akal walau tanpa CSS.

## Anatomi satu elemen

```html
<a href="https://github.com/rina" target="_blank">GitHub saya</a>
```

| Bagian | Contoh | Fungsi |
|---|---|---|
| Tag pembuka | `<a ...>` | Awal elemen, menyebut jenisnya |
| Atribut | `href="..."`, `target="_blank"` | Informasi tambahan untuk elemen |
| Isi | `GitHub saya` | Yang tampil di halaman |
| Tag penutup | `</a>` | Akhir elemen |

Beberapa elemen tidak punya isi dan tidak punya tag penutup, misalnya `<img>`, `<br>`,
dan `<input>`.

## Kerangka dokumen lengkap

```html
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Biodata Rina</title>
  </head>
  <body>
    <h1>Rina Wulandari</h1>
    <p>Mahasiswa Informatika yang sedang belajar web development.</p>
  </body>
</html>
```

| Baris | Kenapa ada |
|---|---|
| `<!DOCTYPE html>` | Memberi tahu browser bahwa ini HTML modern |
| `<html lang="id">` | Bahasa halaman. Pembaca layar memakai ini untuk logat yang tepat |
| `<head>` | Informasi **tentang** halaman, tidak tampil di isi halaman |
| `<meta charset="UTF-8">` | Supaya huruf seperti é dan emoji tidak jadi karakter aneh |
| `<meta name="viewport" ...>` | Supaya tampilan di HP tidak mengecil seperti versi desktop |
| `<title>` | Teks di tab browser dan judul di hasil Google |
| `<body>` | Semua yang **tampil** di halaman |

Di VS Code, ketik `!` lalu tekan `Tab` untuk membuat kerangka ini otomatis. Tapi pahami
dulu setiap barisnya.

## Browser membaca HTML sebagai pohon

Browser mengubah HTML menjadi struktur pohon yang disebut **DOM** (*Document Object
Model*). Setiap elemen adalah cabang, dan elemen di dalamnya adalah anak cabang.

```text
html
├── head
│   └── title
└── body
    ├── h1
    └── p
```

Pohon ini yang nanti diubah-ubah oleh JavaScript. Karena itu **elemen harus tertutup
dengan urutan yang benar**: yang dibuka terakhir, ditutup pertama.

```html
<p>Ini <strong>penting</strong></p>   <!-- benar -->
<p>Ini <strong>penting</p></strong>   <!-- salah: urutan tutup tertukar -->
```

## Teks: heading, paragraf, dan list

### Heading adalah daftar isi, bukan ukuran huruf

`<h1>` sampai `<h6>` menunjukkan **tingkat** judul, seperti bab dan subbab di skripsi.

```html
<h1>Biodata</h1>           <!-- satu h1 per halaman: judul utama -->
  <h2>Pendidikan</h2>
    <h3>SMK</h3>
    <h3>Kuliah</h3>
  <h2>Keahlian</h2>
```

Aturannya: satu `<h1>` per halaman, dan jangan melompat tingkat (`h2` langsung ke `h4`).
Kalau kamu memilih `<h4>` karena "hurufnya lebih kecil", itu salah alasan. Ukuran diatur
dengan CSS.

### Paragraf dan penekanan

- `<p>` untuk paragraf.
- `<strong>` untuk teks yang **penting** (bukan sekadar tebal).
- `<em>` untuk penekanan nada (bukan sekadar miring).

### List

```html
<ul>                         <!-- urutan tidak penting -->
  <li>HTML</li>
  <li>CSS</li>
</ul>

<ol>                         <!-- urutan penting -->
  <li>Install Node.js</li>
  <li>Jalankan npm install</li>
</ol>
```

`<li>` hanya boleh menjadi anak langsung `<ul>` atau `<ol>`.

## Elemen semantik: memberi nama pada bagian halaman

Daripada semua bagian ditulis dengan `<div>`, HTML punya elemen yang **namanya
menjelaskan isinya**:

```html
<body>
  <header>
    <nav>...</nav>
  </header>
  <main>
    <article>
      <h1>Judul Artikel</h1>
      <section>...</section>
    </article>
  </main>
  <footer>...</footer>
</body>
```

| Elemen | Isinya |
|---|---|
| `<header>` | Bagian atas: logo, judul situs, navigasi |
| `<nav>` | Kumpulan tautan navigasi utama |
| `<main>` | Isi utama halaman (satu per halaman) |
| `<article>` | Konten yang bisa berdiri sendiri: artikel blog, kartu produk |
| `<section>` | Bagian bertema di dalam halaman, biasanya punya heading |
| `<footer>` | Bagian bawah: hak cipta, kontak |
| `<div>` | Wadah tanpa makna, dipakai **hanya** untuk keperluan tata letak |

Kenapa repot? Pembaca layar bisa langsung lompat ke `<main>` atau `<nav>`, Google lebih
paham isi halaman, dan developer lain langsung tahu fungsi setiap bagian.

## Block dan inline: cara elemen mengalir

Setiap elemen punya cara menempati ruang (*document flow*):

| Jenis | Perilaku | Contoh |
|---|---|---|
| **Block** | Mulai di baris baru, lebarnya penuh | `<h1>`, `<p>`, `<div>`, `<ul>`, `<section>` |
| **Inline** | Mengalir di dalam baris teks, selebar isinya | `<a>`, `<strong>`, `<em>`, `<span>`, `<img>` |

Ini menjelaskan kenapa dua `<p>` selalu bertumpuk, sementara dua `<a>` berjejer. CSS bisa
mengubah perilaku ini nanti dengan `display`.

## Kesalahan umum

- **Memilih tag berdasarkan tampilan.** `<h3>` karena ukurannya pas, `<br><br>` untuk jarak.
  Tampilan urusan CSS.
- **Semua `<div>`.** Halaman jadi "div soup" yang tidak bisa dipahami mesin maupun manusia.
- **Lupa `lang` dan meta viewport.**
- **Tag tidak tertutup atau urutan tutup tertukar.** Browser mencoba menebak, dan
  tebakannya sering bukan yang kamu mau.

## Ringkasan

- Elemen = tag pembuka + atribut + isi + tag penutup.
- `<head>` berisi informasi tentang halaman, `<body>` berisi yang tampil.
- Browser membaca HTML sebagai pohon (DOM). Tutup elemen dengan urutan yang benar.
- Heading = tingkat judul, bukan ukuran huruf. Satu `<h1>`, tidak melompat tingkat.
- Pakai elemen semantik; `<div>` hanya untuk tata letak.
- Block mulai baris baru, inline mengalir dalam teks.

## Lanjut

- Praktikum: [form diri (biodata)](../../../materi-praktikum/01-latihan-html/soal/01-form-diri.md),
  [artikel blog](../../../materi-praktikum/01-latihan-html/soal/02-artikel-blog.md),
  dan [document flow](../../../materi-praktikum/01-latihan-html/soal/10-document-flow.md).
- Tutorial: [HTML dari nol](../../../tutorial/02-html-dari-nol.md).
- Topik berikutnya: [Form dan input](../02-form-dan-input/teori.md).
