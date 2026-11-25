# Kunci Jawaban: Struktur Dokumen dan Teks

---

## Soal 1

a. Elemen `img`. Atribut: `src` (lokasi gambar), `alt` (teks pengganti untuk pembaca layar
   dan saat gambar gagal dimuat), `width` (lebar).
b. `<img>` tidak membungkus isi apa pun. Yang ditampilkan berasal dari atribut `src`,
   jadi tidak perlu tag penutup.

## Soal 2

a. `<head>` (di dalam `<title>`)
b. `<body>`
c. `<head>`
d. `<body>` (biasanya di dalam `<header>` → `<nav>`)
e. `<head>`

## Soal 3

```text
body
├── header
│   └── h1 ("Toko Kopi")
└── main
    ├── h2 ("Menu")
    └── ul
        ├── li ("Kopi susu")
        └── li ("Americano")
```

## Soal 4

1. **Tidak ada `<!DOCTYPE html>`, `<head>`, dan `lang`** di `<html>`. Juga tidak ada
   `<title>` dan meta viewport.
2. **Dua `<h1>`.** "Pendidikan" seharusnya `<h2>`.
3. **Melompat dari `<h1>` ke `<h4>`.** "Kuliah" seharusnya `<h3>` di bawah "Pendidikan".
4. **Urutan tutup tertukar:** `<strong>Amikom</p></strong>` seharusnya
   `<strong>Amikom</strong></p>`.
5. **`<p>` sebagai anak langsung `<ul>`.** Isi `<ul>` hanya boleh `<li>`. Pindahkan
   "Daftar keahlian:" ke atas `<ul>`, atau jadikan heading.

## Soal 5

a. `article`
b. `footer`
c. `div` (murni untuk tata letak, tidak punya makna)
d. `nav`
e. `section`

## Soal 6

a. `<strong>` dan `<a>` adalah elemen **inline**: mengalir di dalam baris teks dan hanya
   selebar isinya.
b. `<p>` adalah elemen **block**: selalu mulai di baris baru dan mengambil lebar penuh.

## Soal 7

Alasan (cukup dua):

- **Pembaca layar** memakai heading untuk melompat antarbagian, seperti daftar isi.
  Dengan `<div>` semua, pengguna tunanetra harus mendengar seluruh halaman dari atas.
- **Mesin pencari** memakai heading untuk memahami topik halaman.
- **Developer lain** (dan kamu sendiri nanti) langsung paham struktur halaman dari tag-nya.
- Tampilan bisa diubah kapan saja dengan CSS, tapi makna hanya bisa diberikan oleh HTML.
