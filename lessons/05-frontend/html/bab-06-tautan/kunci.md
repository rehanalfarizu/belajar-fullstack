# Kunci Bab 6. Tautan

[Kembali ke materi](materi.md)

## Level 1

`index.html`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Beranda</title>
</head>
<body>
  <h1>Beranda</h1>
  <p><a href="tentang.html">Tentang saya</a></p>
  <p><a href="https://amikom.ac.id" target="_blank" rel="noopener noreferrer">Website kampus</a></p>
</body>
</html>
```

`tentang.html` cukup berisi `<a href="index.html">Kembali ke beranda</a>`.

## Level 2

Menu yang benar berbeda di setiap halaman, karena posisi filenya berbeda:

| Halaman ini | Beranda | Proyek | Tugas akhir | Kontak |
|---|---|---|---|---|
| `index.html` | `index.html` | `projects/index.html` | `projects/tugas-akhir/index.html` | `kontak.html` |
| `projects/index.html` | `../index.html` | `index.html` | `tugas-akhir/index.html` | `../kontak.html` |
| `projects/tugas-akhir/index.html` | `../../index.html` | `../index.html` | `index.html` | `../../kontak.html` |
| `kontak.html` | `index.html` | `projects/index.html` | `projects/tugas-akhir/index.html` | `kontak.html` |

Contoh `projects/tugas-akhir/index.html`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tugas Akhir</title>
</head>
<body>
  <nav>
    <a href="../../index.html">Beranda</a> |
    <a href="../index.html">Proyek</a> |
    <a href="index.html">Tugas akhir</a> |
    <a href="../../kontak.html">Kontak</a>
  </nav>
  <h1>Tugas Akhir</h1>
  <p>Sistem informasi perpustakaan berbasis web.</p>
</body>
</html>
```

Kontak:

```html
<p><a href="mailto:nama@students.kampus.ac.id">Kirim email</a></p>
<p><a href="tel:+6281234567890">Telepon</a> saya</p>
```

## Level 3

Ditulis di `projects/tugas-akhir/index.html`:

| No. | Tautan | Menuju | Alasan |
|---|---|---|---|
| 1 | `../index.html` | `projects/index.html` | Naik satu folder ke `projects/` |
| 2 | `../../kontak.html` | `kontak.html` di akar `bab-06/` | Naik dua folder |
| 3 | `../../proyek/index.html` | `projects/index.html` | Naik dua, lalu masuk lagi ke `projects/`. Benar, tapi berputar. Nomor 1 lebih ringkas. |
| 4 | `index.html#fitur` | Halaman ini sendiri, langsung ke elemen `id="fitur"` | `index.html` di folder yang sama = dirinya sendiri |
| 5 | `/kontak.html` | `kontak.html` di **akar server** | Benar hanya kalau folder `bab-06/` adalah akar server. Dengan Live Server yang dibuka dari folder repo, akarnya adalah folder repo, jadi tautan ini menuju `/kontak.html` di akar repo yang tidak ada (404). |

Untuk nomor 4, tambahkan misalnya:

```html
<h2 id="fitur">Fitur</h2>
```
