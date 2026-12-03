# Arsitektur akademi

Gunakan [panduan sesi](../START-HERE.md) untuk belajar. Gunakan
[daftar pengembangan](ANTRIAN.md) untuk melihat pendalaman yang masih diperlukan.
[Audit dan cakupan praktik](AUDIT-PRAKTIK.md) melacak koreksi metode belajar.

```text
README.md                   pengantar dan navigasi
START-HERE.md               kegiatan pertama dan cara melanjutkan
LEARNING-ROADMAP.md          urutan utama dan jalur paralel
CURRICULUM.md                indeks 43 kegiatan dan bukti
LEARNING-RULES.md            cara berlatih dan memakai AI
academy/
  curriculum/               katalog kegiatan
  prerequisites/            aturan prasyarat
  learning-paths/           panduan jalur dan tutor
  assessments/              sistem penilaian
docs/                       rujukan teknis per bidang
lessons/                    16 kelompok pelajaran, dari komputer sampai karier
labs/                       praktikum, kode awal, dan uji
projects/                   proyek pemula sampai proyek akhir
assessments/                soal mandiri dan rubrik
troubleshooting/            gejala, pemeriksaan, dan perbaikan
templates/                  format kegiatan
career/                     portofolio dan simulasi
progress/                   bukti sesi dan berkas kerja pribadi
scripts/                    perintah belajar dan validasi
tools/                      panduan alat dan aset lingkungan lokal
.vscode/                     tugas dan konfigurasi penelusuran galat
```

## Cara kurikulum bekerja

1. [Katalog](curriculum/README.md) menyimpan ID, materi, prasyarat, dan bukti.
2. Pelajari konsep, prediksi hasil, kerjakan latihan, lalu periksa hasilnya.
3. Simpan tingkat dan bukti dengan `npm run belajar -- catat`. ID kegiatan
   tetap dipakai saat berkas berpindah.
4. Perintah `npm run belajar` membuka sesi berikutnya. Jika kegiatan
   belum siap, perintah mencari prasyarat paling awal yang bisa dikerjakan.

Contoh, latihan, dan pengujian yang bergantung pada satu paket tetap berada
di dekat paketnya. Misalnya pengujian API memerlukan dependensi paket Node
di [pelajaran backend](../lessons/06-backend/nodejs/README.md). Indeks proyek
memperlihatkan jalur pengerjaannya.

## Pemeliharaan

- [Audit dan migrasi](AUDIT.md) mencatat keputusan struktur.
- [Prasyarat](prerequisites/README.md) dan [penilaian](assessments/README.md)
  menjelaskan bukti sebelum maju.
- [Templat](../templates/README.md) menjelaskan isi minimal kegiatan.
- [Tutor](learning-paths/TUTOR.md) memakai jalur dan catatan sesi yang sama.
- [Pendalaman](ANTRIAN.md) melacak pekerjaan berikutnya, termasuk integrasi
  Prisma, NestJS, layanan Rust, dan model AI.
