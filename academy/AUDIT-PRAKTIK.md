# Audit cakupan praktik

Pemeriksaan dilakukan pada 3 Desember 2026. Sebelum koreksi, `npm run validate`
lulus 21 uji dan memuat 32 peringatan HTML. Pemeriksaan di bawah melihat
direktori materi lama yang ditunjuk setiap ID. Kolom menghitung berkas di
direktori itu dan turunannya menurut nama serta jenis. Materi sejajar di
folder lain tidak ikut dihitung. Nama berkas memberi petunjuk pemeriksaan,
sehingga angka bukan bukti bahwa kegiatan berjalan atau memenuhi siklus.

Dari 43 ID, 31 tidak memiliki contoh bernama khas di lokasi itu,
28 tidak memiliki calon berkas awal, 41 tidak menunjukkan berkas
diagnosis lewat nama, dan 33 tidak menunjukkan uji otomatis lewat nama.
Langkah verifikasi tiap jalur tetap perlu diperiksa di lingkungan aslinya.

## Temuan dari pembacaan alur

- **Terminal, berpikir, koleksi, dan penilaian fondasi.** Materi pertama
  memakai beberapa contoh atau meminta membuat berkas sendiri. Jalur masuk
  belum menghubungkan contoh, berkas kerja mandiri, galat, dan uji otomatis.
- **JavaScript dasar.** Kelas sudah punya banyak contoh, soal, dan sebagian
  uji per berkas. Peralihan antara prediksi, diagnosis, latihan mandiri,
  dan batas kelulusan masih bergantung pada pembaca. Paket awal kini
  menghubungkan langkah-langkah itu.
- **Penyingkapan solusi.** Sebagian kelas dan laboratorium menautkan kunci
  langsung dari instruksi. Ini perlu ditinjau per kegiatan, terutama
  apabila tautan tampil sebelum pelajar melakukan percobaan. Paket fondasi
  yang baru menyediakan contoh berbeda dari tugas dan starter mandiri
  yang belum diimplementasikan. Kunci lama tetap tersedia untuk pekerjaan
  yang sebelumnya merujuknya.
- **Framework dan jalur lanjutan.** Banyak materi memiliki praktikum
  di lokasi terpisah. Next.js, arsitektur, operasi, karier, dan beberapa
  topik Rust memerlukan pasangan tugas yang dapat diedit, diagnosis,
  dan verifikasi eksplisit sebelum dinyatakan memenuhi seluruh siklus.
- **Kemajuan.** Sebelumnya satu ringkasan tingkat dapat disimpan dari
  pernyataan singkat. Sekarang penyimpanan tingkat 4 ke atas memeriksa
  prasyarat, bukti per aspek, dan hasil uji yang terhubung untuk paket awal.

## Inventaris lokasi awal

| ID | Contoh | Calon awal | Nama diagnosis | Uji | Status setelah koreksi awal |
|---|---:|---:|---:|---:|---|
| `komputer` | 0 | 0 | 0 | 0 | Siklus baru |
| `git` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `berpikir` | 0 | 0 | 0 | 0 | Siklus baru |
| `javascript-pertama` | 3 | 5 | 1 | 0 | Siklus baru |
| `variabel` | 4 | 4 | 0 | 0 | Siklus baru |
| `kondisi` | 4 | 4 | 0 | 0 | Siklus baru |
| `perulangan` | 4 | 4 | 0 | 0 | Siklus baru |
| `fungsi` | 4 | 4 | 0 | 0 | Siklus baru |
| `koleksi` | 0 | 0 | 0 | 0 | Siklus baru |
| `algoritma` | 0 | 0 | 0 | 2 | Perlu inspeksi lanjutan |
| `baca-kode` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `debug` | 0 | 0 | 0 | 2 | Perlu inspeksi lanjutan |
| `fondasi` | 0 | 0 | 0 | 0 | Siklus baru |
| `html` | 43 | 63 | 0 | 0 | Perlu inspeksi lanjutan |
| `css` | 39 | 61 | 0 | 0 | Perlu inspeksi lanjutan |
| `dom` | 6 | 7 | 0 | 0 | Perlu inspeksi lanjutan |
| `asinkron` | 4 | 5 | 0 | 0 | Perlu inspeksi lanjutan |
| `typescript` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `react` | 0 | 23 | 0 | 5 | Perlu inspeksi lanjutan |
| `node-http` | 2 | 4 | 0 | 3 | Perlu inspeksi lanjutan |
| `express` | 2 | 4 | 0 | 3 | Perlu inspeksi lanjutan |
| `postgresql` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `api-perpustakaan` | 0 | 26 | 2 | 5 | Perlu inspeksi lanjutan |
| `next` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `laravel` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `vue` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `rust-dasar` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `rust-ownership` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `rust-result` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `rust-cli` | 4 | 2 | 0 | 2 | Perlu inspeksi lanjutan |
| `rust-thread` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `arsitektur` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `desain-sistem` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `validasi` | 0 | 0 | 0 | 2 | Perlu inspeksi lanjutan |
| `audit-aman` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `docker` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `ci` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `operasi` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `pengujian` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `uji-frontend` | 0 | 1 | 0 | 4 | Perlu inspeksi lanjutan |
| `ai-evaluasi` | 0 | 0 | 0 | 2 | Perlu inspeksi lanjutan |
| `portofolio` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |
| `proyek-akhir` | 0 | 0 | 0 | 0 | Perlu inspeksi lanjutan |

Untuk pekerjaan berikutnya, gunakan [prioritas per bidang](ANTRIAN.md#prioritas-konversi-praktik).
Lihat [paket fondasi](../labs/fundamentals/siklus/README.md) untuk kegiatan yang sudah
punya struktur 12 bagian. Pada paket tersebut, setiap uji mengukur perilaku
yang dapat diamati. Penjelasan, bantuan, dan kemandirian tetap dicek terpisah.

## Verifikasi koreksi awal

- Sembilan paket menyediakan 18 berkas contoh dan pembacaan kode yang
  dapat dijalankan. Uji kode awal mandiri dan diagnosis menunjukkan
  kegagalan yang diharapkan.
- Seluruh 125 kasus kontrak lulus pada implementasi verifikasi di ruang
  kerja sementara. Berkas pelajar tetap disediakan sebagai starter.
- Uji CLI memeriksa pemulihan kemajuan lama, perlindungan berkas yang
  sudah diedit, bukti dari bantuan penuh, dan kegagalan uji yang harus
  mencegah penyimpanan tingkat 4.
- [Profil kedai buku](../projects/beginner/profil-usaha/README.md) memberi
  brief, kode awal, tahapan penerimaan, dan uji jam layanan. Pengembangan
  fitur tetap dilakukan oleh pelajar.

[Peta JavaScript](https://roadmap.sh/javascript) dipakai sebagai
pemeriksaan cakupan topik. Rujukan konsep bahasa, pengujian, dan debugger
dicatat di setiap paket.
