# Soal Teori: Struktur Dokumen dan Teks

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Anatomi elemen

```html
<img src="foto.jpg" alt="Foto Rina tersenyum" width="200" />
```

a. Sebutkan nama elemen dan semua atributnya.
b. Kenapa elemen ini tidak punya tag penutup?

## Soal 2: Head atau body?

Untuk setiap isi berikut, tulis apakah tempatnya di `<head>` atau `<body>`:

a. Judul yang muncul di tab browser
b. Foto profil
c. `<meta charset="UTF-8">`
d. Navigasi menu
e. Meta viewport

## Soal 3: Gambar pohon DOM

```html
<body>
  <header>
    <h1>Toko Kopi</h1>
  </header>
  <main>
    <h2>Menu</h2>
    <ul>
      <li>Kopi susu</li>
      <li>Americano</li>
    </ul>
  </main>
</body>
```

Gambar pohon DOM-nya mulai dari `body`.

## Soal 4: Temukan kesalahan

Ada lima masalah di kode ini. Temukan dan jelaskan.

```html
<html>
  <body>
    <h1>Profil</h1>
    <h1>Pendidikan</h1>
    <h4>Kuliah</h4>
    <p>Saya kuliah di <strong>Amikom</p></strong>
    <ul>
      <p>Daftar keahlian:</p>
      <li>HTML</li>
    </ul>
  </body>
</html>
```

## Soal 5: Pilih elemen semantik

Pilih elemen yang paling tepat (`header`, `nav`, `main`, `article`, `section`, `footer`, `div`):

a. Satu kartu produk yang bisa ditampilkan sendiri di halaman lain
b. Teks "© 2026 Toko Kopi" di bagian bawah
c. Wadah yang hanya dipakai untuk membuat dua kolom sejajar
d. Kumpulan tautan Beranda, Menu, Kontak
e. Bagian "Testimoni pelanggan" di halaman beranda

## Soal 6: Block atau inline?

```html
<p>Halo, nama saya <strong>Rina</strong>. Lihat <a href="#">portfolio</a> saya.</p>
<p>Paragraf kedua.</p>
```

a. Kenapa "Rina" dan "portfolio" tetap berada di baris yang sama dengan teks di sekitarnya?
b. Kenapa "Paragraf kedua." berada di baris baru?

## Soal 7: Alasan

Temanmu bilang: "Kenapa repot pakai `<h2>` dan `<h3>` dengan benar? Aku pakai `<div>`
semua terus atur ukurannya pakai CSS, tampilannya sama saja." Berikan minimal dua alasan
kenapa itu kurang baik.
