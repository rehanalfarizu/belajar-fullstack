# Audit awal repositori

Audit dilakukan pada 3 Desember 2026 di cabang `fitur-baru`. Sebelum
restrukturisasi, terdapat 606 entri perubahan pada laporan status Git,
termasuk pemindahan yang sudah masuk indeks dan perubahan bahasa di berkas kerja.

| Area | Temuan awal | Keputusan |
|---|---|---|
| Jalur web | Kelas HTML, CSS, JavaScript, Node.js, dan React sudah mempunyai bab, contoh, serta latihan. TypeScript, Laravel, Vue, integrasi, dan level lanjutan mencampur materi siap dengan kerangka. | Katalog menunjuk bab dan praktikum yang tersedia. Status pendalaman dicatat di antrian. |
| Fondasi | Teori cara kerja komputer, Git, pola pikir pemrograman, soal logika, dan pelajaran JavaScript sudah tersedia di beberapa folder. | Satukan navigasi melalui prasyarat dan penilaian. Tambahkan lab lintas konsep dengan uji acuan. |
| Jalur spesialisasi | Keamanan web dan topik lanjutan tersedia. Pencarian awal tidak menemukan proyek Cargo atau sumber Rust. Materi AI belum mempunyai jalur dan uji yang bisa dijalankan. | Tambahkan jalur Rust dari dasar ke pemrosesan berkas dan konkurensi. Gunakan evaluasi respons AI tiruan sebagai latihan pertama. |
| Materi yang bertumpang tindih | Sejumlah kelas menyimpan jalur bab dan materi teori/praktikum lama. Beberapa proyek berbagi konteks perpustakaan. | Jadikan jalur bab dan aktivitas yang paling siap sebagai rute utama. Pertahankan rujukan yang masih dipakai. |
| Kemajuan | Jurnal Markdown menyimpan format sesi. Kuis bahasa Inggris punya penyimpanan kemajuannya sendiri. | Pertahankan jurnal dan data kuis. Tambahkan catatan akademi berbasis ID dan bukti. |
| Alat | Node.js 24.11.1 tersedia. Docker dan PHP terdeteksi. Cargo dan Rust belum ada pada PATH. Folder konfigurasi VS Code belum tersedia. | Jalankan jalur awal dengan Node. Cargo dipakai hanya pada jalur Rust. Tambahkan tugas dan konfigurasi penelusuran galat VS Code. |
| Instruksi AI | `AGENTS.md` berisi aturan bahasa dan petunjuk bantuan awal. | Tambahkan alur tutor, sumber kemajuan, dan cara mencatat bukti. |

`npm run validate` lulus pada awal audit. Ringkasannya memuat 1.990 berkas,
900 Markdown, 672 skrip, 16 Vue, dan 253 HTML. Ada 296 peringatan dari
pemeriksaan berkas, antara lain arsip terkompresi yang dibaca sebagai teks
serta latihan HTML yang sengaja dimulai tanpa kerangka lengkap.
Pemeriksaan ini mengukur struktur, sintaks, dan contoh TypeScript tertentu.
Uji perilaku tetap dijalankan per proyek atau laboratorium.

Lihat [kurikulum](../CURRICULUM.md) untuk rute akademi dan
[daftar pengembangan](ANTRIAN.md) untuk pekerjaan per bidang.

## Migrasi struktur fisik

Kedua lampiran master prompt mempunyai isi yang sama. Kerangka di bagian 14
menjadi acuan nama berkas utama dan pembagian materi berdasarkan tujuan.
Pemeriksaan tepat sebelum pemindahan membaca 2.056 berkas dan lulus
20 uji Node. Ada 623 entri perubahan Git pada saat itu.

Migrasi memindahkan 2.056 entri, termasuk materi, berkas kerja pribadi,
aset, dan direktori dependensi. Lokasi tujuan diperiksa agar tidak
menimpa berkas, lalu isi berkas yang hanya dipindah dibandingkan dengan
checksum awal. Kelas bernomor dipetakan ke `lessons/`, `labs/`,
`projects/`, `docs/`, atau `assessments/` sesuai tujuan isinya.
Jurnal dan jawaban latihan berada di [ruang kerja pelajar](../progress/workspace/README.md).

Paket Node dan React tetap menyimpan contoh dan uji yang memerlukan
dependensinya masing-masing. Rujukan lintas folder, perintah latihan,
pengabaian hasil build, konfigurasi VS Code, dan aset Compose mengikuti
lokasi baru. Titik awal sesi kosong kini materi komputer dan terminal.
Catatan kegiatan yang sudah tersimpan tetap dikenali melalui ID.

## Hasil verifikasi migrasi

- `npm run validate` lulus dengan 43 aktivitas dan 21 uji Node. Pemeriksaan
  HTML masih melaporkan 32 peringatan yang sudah ada sebelum migrasi.
- Pemeriksaan perbandingan atas 360 impor JavaScript dan rujukan aset lokal
  yang sebelumnya memiliki tujuan menemukan seluruh tujuannya di lokasi baru.
- Galeri React berhasil dibangun setelah latihan konversi HTML yang
  sengaja belum sah dikeluarkan dari kompilasi galeri. Latihannya tetap
  dapat dikerjakan dan diuji dari editor. Solusi acuan proyek React lulus
  27 uji pada Node.js 24.23.0.
- Uji Cargo, program pembaca berkas, dan contoh pengiriman pesan
  antarthread lulus pada Rust 1.100.1.
- Compose berhasil membaca konfigurasi dan menemukan kedua aset yang
  dipasang sebagai volume. Daemon Docker sedang tidak aktif, jadi
  pemeriksaan ini baru mencakup konfigurasi dan berkas lokal.
