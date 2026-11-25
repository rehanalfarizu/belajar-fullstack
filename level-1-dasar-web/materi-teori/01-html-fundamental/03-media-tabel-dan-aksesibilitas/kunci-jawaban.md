# Kunci Jawaban: Media, Tabel, dan Aksesibilitas

---

## Soal 1

a. `alt="Rina mempresentasikan proyek di depan juri lomba IoT"` (sebutkan isi dan maksudnya).
b. `alt=""`: hiasan, jadi dilewati pembaca layar. Atributnya tetap ditulis.
c. `alt="Beranda Toko Kopi"`: gambar yang menjadi tautan dijelaskan berdasarkan
   **tujuannya**, bukan rupanya.
d. `alt="Workshop React, Sabtu 12 Desember, Gedung 5"`: teks penting di gambar harus ada
   di `alt`.

## Soal 2

a. Gambar baru diunduh saat hampir masuk layar. Halaman awal lebih cepat, kuota hemat.
b. Browser menyiapkan ruang sesuai ukuran gambar sebelum gambar selesai dimuat, sehingga
   isi halaman tidak bergeser tiba-tiba.
c. Memberi beberapa pilihan file dengan ukuran berbeda. Browser memilih yang paling cocok
   dengan layar, sehingga HP tidak mengunduh gambar ukuran desktop.

## Soal 3

a. **Ya**: data baris dan kolom.
b. **Bukan**: tata letak diatur CSS (flexbox atau grid).
c. **Ya**: data yang dibandingkan per kolom.
d. **Bukan**: galeri adalah tata letak; pakai CSS grid.

## Soal 4

```html
<table>
  <caption>Nilai UTS</caption>
  <thead>
    <tr>
      <th scope="col">Nama</th>
      <th scope="col">Nilai</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Andi</th>
      <td>85</td>
    </tr>
    <tr>
      <th scope="row">Budi</th>
      <td>70</td>
    </tr>
  </tbody>
</table>
```

Nama ditulis dengan `<td>` biasa juga masih diterima. Dengan `th scope="row"`, pembaca layar
bisa membacakan "Andi, Nilai: 85".

## Soal 5

`<div>` tidak bisa dicapai dengan tombol `Tab`, tidak bisa ditekan dengan `Enter` atau
spasi, dan pembaca layar tidak mengumumkannya sebagai tombol. Pengguna keyboard dan
pembaca layar tidak bisa mengirim form.

```html
<button type="button" onclick="kirim()">Kirim</button>
```

Atau, kalau di dalam form, `<button type="submit">` tanpa `onclick`.

## Soal 6

Pembaca layar bisa menampilkan daftar semua tautan di halaman. Tiga kali "klik di sini"
tidak memberi tahu ke mana tautan itu pergi. Contoh perbaikan:

- "Lihat kode aplikasi kasir di GitHub"
- "Buka demo dashboard digital twin"
- "Kunjungi website Ruang Situs"

## Soal 7

Klik di bagian atas halaman, lalu tekan `Tab` berulang kali (dan `Shift` + `Tab` untuk
mundur). Perhatikan:

- Semua tautan, tombol, dan isian form bisa dicapai.
- Selalu terlihat elemen mana yang sedang dipilih (ada garis fokus).
- Urutannya masuk akal, mengikuti urutan baca.
- Tombol bisa ditekan dengan `Enter` atau spasi, dropdown bisa dibuka.
- Tidak ada "jebakan" yang membuat fokus tidak bisa keluar dari satu bagian.

## Soal 8

Contoh:

```html
<title>Rina Wulandari, Web Developer | Portfolio</title>
<meta
  name="description"
  content="Mahasiswa Informatika yang membangun aplikasi web dengan React dan Node.js. Lihat proyek kasir, dashboard digital twin, dan website klien."
/>
```

Ciri yang baik: menyebut siapa dan apa, memakai kata yang mungkin dicari orang, dan
deskripsinya cukup pendek untuk tampil utuh di hasil pencarian (sekitar satu sampai dua
kalimat).
