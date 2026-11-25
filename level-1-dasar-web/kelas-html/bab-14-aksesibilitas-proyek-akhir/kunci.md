# Kunci Bab 14. Aksesibilitas dan Proyek Akhir

[Kembali ke materi](materi.md)

## Level 1

Bandingkan dengan [`contoh/02-sesudah.html`](contoh/02-sesudah.html). Jawabanmu boleh berbeda, asalkan semua sembilan
masalah di tabel 14.1 sudah diperbaiki. Yang paling sering terlewat:

- `lang="id"` dan meta viewport (tidak terlihat di layar, jadi mudah lupa).
- Mengganti `div onclick` dengan `button`, bukan sekadar memberi `div` itu tampilan seperti tombol.
- Memberi `width` dan `height` pada gambar.

Kalau Lighthouse belum 100, baca bagian yang gagal. Lighthouse menunjuk elemen yang bermasalah beserta
alasannya.

## Level 2

Tidak ada satu jawaban. Contoh isi jurnal:

| Halaman | Masalah yang ditemukan | Perbaikan |
|---|---|---|
| `blog.html` | Nama blog di header memakai `h1`, judul artikel juga `h1` | Nama blog jadi `p` |
| `daftar-ukm.html` | Checkbox tidak di dalam `fieldset` | Tambah `fieldset` + `legend` |
| `jadwal.html` | Kolom jam memakai `td` | Ganti `th scope="row"` |

Kalau kamu tidak menemukan masalah sama sekali, periksa lagi dengan keyboard saja. Biasanya ada yang
terlewat.

## Level 3: proyek akhir

Kunci proyek akhir berupa kerangka dan cara memeriksa. Isinya milikmu.

### Kerangka satu halaman (`buku/laskar-pelangi.html`)

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Laskar Pelangi | Perpustakaan Mini</title>
  <meta name="description" content="Detail buku Laskar Pelangi karya Andrea Hirata: sinopsis, ketersediaan, dan cara meminjam di Perpustakaan Mini.">
  <link rel="icon" href="../gambar/ikon.svg" type="image/svg+xml">
</head>
<body>
  <header>
    <p>Perpustakaan Mini</p>
    <nav>
      <ul>
        <li><a href="../index.html">Beranda</a></li>
        <li><a href="../katalog.html" aria-current="page">Katalog</a></li>
        <li><a href="../pinjam.html">Pinjam</a></li>
        <li><a href="../tentang.html">Tentang</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h1>Laskar Pelangi</h1>
      <figure>
        <img src="../gambar/sampul-laskar-pelangi.jpg" alt="Sampul buku Laskar Pelangi" width="400" height="600"
          style="width: 200px; height: auto;">
        <figcaption>Andrea Hirata, 2005.</figcaption>
      </figure>

      <section>
        <h2>Sinopsis</h2>
        <p>Tulis sinopsis dengan kata-katamu sendiri.</p>
      </section>

      <section>
        <h2>Tanya Jawab</h2>
        <details>
          <summary>Berapa lama boleh dipinjam?</summary>
          <p>Tujuh hari.</p>
        </details>
      </section>

      <p><a href="../pinjam.html">Pinjam buku ini</a></p>
    </article>
  </main>

  <footer>
    <p>&copy; 2026 Perpustakaan Mini</p>
  </footer>
</body>
</html>
```

### Catatan

- **`aria-current="page"`**: menandai tautan menu yang menunjuk halaman yang sedang dibuka. Pembaca layar
  membacakan "Katalog, halaman saat ini". Di halaman detail buku, yang ditandai boleh "Katalog" karena
  buku adalah bagian dari katalog. Di `katalog.html` sendiri, tandai "Katalog" juga. Di `index.html`,
  tandai "Beranda".
- **Menu dari dalam `buku/`** memakai `../` untuk semua tautan. Ini bagian yang paling sering salah.
  Klik setiap tautan menu dari setiap halaman.
- **Menu memakai `ul`** di dalam `nav`. Pembaca layar mengumumkan "daftar, 4 item", sehingga pengguna
  tahu ada berapa menu.

### Urutan pengerjaan yang disarankan

1. Buat struktur folder dan lima file kosong dengan kerangka lengkap. Commit.
2. Buat `header`/`nav`/`footer` di `index.html`, salin ke halaman lain, sesuaikan `../` dan
   `aria-current`. Klik semua tautan. Commit.
3. Isi halaman satu per satu: katalog (tabel), detail buku, form pinjam, tentang. Commit setiap halaman.
4. Jalankan `npx html-validate`, perbaiki semua error. Commit.
5. Lighthouse setiap halaman, perbaiki. Tes keyboard di setiap halaman. Commit.
6. Jelaskan kode ke teman, atau rekam dirimu menjelaskan. Bagian yang membuatmu ragu adalah bagian yang
   perlu dipelajari ulang.
