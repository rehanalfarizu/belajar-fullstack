# Bab 16. Proyek: Perpustakaan Interaktif

> Prasyarat: Bab 1–15 dan proyek perpustakaan Kelas CSS
> ([bab 14](../../kelas-css/bab-14-proyek-perpustakaan/materi.md)).

Website perpustakaanmu sudah punya struktur (HTML) dan tampilan (CSS). Sekarang ia menjadi aplikasi: data
buku dimuat dari file, bisa dicari dan disaring, buku bisa dimasukkan ke daftar pinjam yang tersimpan, dan
form pinjam diperiksa sebelum dikirim.

Di Kelas Node, file `buku.json` akan diganti dengan server dan database buatanmu sendiri. Karena itu, semua
pengambilan data harus lewat **satu modul**, supaya nanti cukup satu file yang diubah.

## Persiapan

1. Salin folder `perpustakaan/` dari `kelas-css/bab-14-proyek-perpustakaan/latihan/` ke
   [`latihan/`](latihan/) bab ini.
2. Salin [`latihan/buku.json`](latihan/buku.json) (12 buku) ke `latihan/perpustakaan/data/buku.json`.
3. Buat folder `latihan/perpustakaan/js/`. Commit sebelum mulai.

## Struktur yang diminta

```
perpustakaan/
├── data/buku.json
└── js/
    ├── api.mjs        semua fetch ada di sini, dan hanya di sini
    ├── logika.mjs     fungsi murni: saring, cari, validasi, keranjang (tanpa document/localStorage)
    ├── simpan.mjs     localStorage dengan try/catch
    ├── tampilan.mjs   fungsi render
    ├── katalog.mjs    halaman katalog: menyambungkan semuanya
    ├── detail.mjs     halaman detail buku
    ├── pinjam.mjs     halaman form pinjam
    └── logika.uji.mjs uji logika dengan Node
```

## Kebutuhan

### Katalog (bab 9, 10, 13)

- [ ] Data dimuat dari `data/buku.json` dengan `fetch`, dengan **empat keadaan**: memuat, error (dengan
  tombol coba lagi), kosong, berhasil.
- [ ] Tabel katalog dirender dari data, bukan ditulis di HTML.
- [ ] Pencarian judul **atau** penulis, dan filter kategori, bekerja bersamaan. Pencarian tidak memanggil
  `fetch` ulang.
- [ ] Buku dengan stok 0 ditandai "habis" (teks, bukan hanya warna).
- [ ] Setiap judul menautkan ke halaman detail: `buku/detail.html?id=3`.

### Detail buku (bab 8, 13)

- [ ] Halaman `buku/detail.html` membaca `id` dari alamat dengan
  `new URLSearchParams(location.search).get("id")`, memuat data, dan menampilkan buku itu.
- [ ] Kalau `id` tidak ada atau bukan angka atau bukunya tidak ditemukan: pesan yang jelas dan tautan
  kembali ke katalog.
- [ ] `document.title` berisi judul buku.

### Daftar pinjam (bab 7, 10, 12)

- [ ] Tombol "Tambah ke daftar pinjam" di katalog dan detail. Maksimal 3 buku, tanpa dobel, buku habis tidak
  bisa ditambah.
- [ ] Daftar tersimpan di `localStorage` dan terlihat di semua halaman (misalnya jumlahnya di navbar).
- [ ] Bisa membatalkan satu buku.

### Form pinjam (bab 11)

- [ ] Menampilkan buku di daftar pinjam.
- [ ] Validasi nama, NIM, dan tanggal ambil (tidak boleh sebelum hari ini dan tidak lebih dari 7 hari lagi)
  dengan pesan error aksesibel.
- [ ] Kalau benar: tampilkan ringkasan "Sari (22.11.4567) mengambil 2 buku pada Kamis, 3 Desember 2026",
  lalu kosongkan daftar pinjam.

### Kualitas (bab 14, 15)

- [ ] Struktur modul seperti di atas. `logika.mjs` tidak menyentuh `document` atau `localStorage`.
- [ ] `node .../js/logika.uji.mjs` menguji minimal 10 kasus, semua LULUS.
- [ ] Tidak ada `innerHTML` untuk data. Tidak ada error di Console.
- [ ] Semua fitur bisa dipakai dengan keyboard.

## Bukti selesai

- [ ] Semua kebutuhan tercentang.
- [ ] Uji logika lulus.
- [ ] Rekam layar 1–2 menit yang menunjukkan setiap fitur dan keempat keadaan katalog (keadaan error: ganti
  nama file data sementara; keadaan memuat: Network throttling).
- [ ] Kamu bisa menjelaskan alur dari klik "Tambah ke daftar pinjam" sampai tersimpan, baris demi baris.

Kunci bab ini berupa potongan kode untuk bagian yang paling sering macet, dan rubrik: [kunci.md](kunci.md).

Berikutnya: [Bab 17. Proyek latihan](../bab-17-proyek-latihan/materi.md)
