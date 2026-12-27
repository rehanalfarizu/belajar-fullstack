# Akademi Rekayasa Perangkat Lunak

## Urutan belajar

**Mulai dari folder [`00-MULAI-DI-SINI`](00-MULAI-DI-SINI/README.md).** Isinya langkah
bernomor dengan tautan ke setiap materi. Kerjakan dari atas ke bawah.

| Tahap | Buka | Langkah | Hasil di akhir |
|---|---|---|---|
| 1 | [Logika dan dasar JavaScript](00-MULAI-DI-SINI/1-logika.md) | 1–18 | Kamu bisa menulis program kecil tanpa contoh |
| 2 | [Halaman web](00-MULAI-DI-SINI/2-web.md) | 19–31 | Halaman web yang bisa diklik, diisi, dan dipakai di ponsel |
| 3 | [Server dan database](00-MULAI-DI-SINI/3-server.md) | 32–55 | API yang menyimpan data dan menjaga hak akses |
| 4 | [React dan portofolio](00-MULAI-DI-SINI/4-react.md) | 56–69 | Aplikasi lengkap yang terhubung ke API buatanmu |
| 5 | [IoT](00-MULAI-DI-SINI/5-iot.md) | 70–72 | Data sensor dari ESP32 tampil di halaman web buatanmu |

Folder lain tidak perlu kamu buka sendiri. Kamu akan sampai ke sana lewat tautan langkah.

<details>
<summary>Daftar halaman lain</summary>

| Yang ingin kamu lakukan | Buka |
|---|---|
| Mencoba sesi pertama dari terminal | [Sesi pertama](START-HERE.md) |
| Memilih urutan dan jalur | [Peta belajar](LEARNING-ROADMAP.md) |
| Melihat seluruh kegiatan, prasyarat, dan bukti | [Kurikulum](CURRICULUM.md) |
| Membaca materi sebuah topik | [Pelajaran](lessons/README.md) |
| Mengerjakan soal yang dapat diuji | [Laboratorium](labs/README.md) |
| Membangun sesuatu untuk pengguna | [Proyek](projects/README.md) |
| Mengukur kemampuan secara mandiri | [Penilaian](assessments/README.md) |
| Mengulang sesi berikutnya dari bukti terakhir | [Kemajuan](progress/README.md) |
| Mencari penyebab galat atau membaca rujukan | [Pemecahan masalah](troubleshooting/README.md) dan [dokumentasi](docs/README.md) |

</details>

## Cara menjalankan

Pakai Node.js 22.18 atau lebih baru. Dari folder utama:

```bash
npm run belajar
```

Untuk memeriksa repositori setelah mengubah materi atau contoh, pasang
dependensi pemeriksaan dengan `npm install`, lalu jalankan `npm run validate`.
Ikuti [standar lingkungan](docs/computer-science/standar-lingkungan.md) saat
kegiatan memerlukan alat tambahan.

[Arsitektur akademi](academy/README.md) menjelaskan struktur fisik,
pencatatan sesi, dan tahap pengembangan. [Aturan belajar](LEARNING-RULES.md)
menjelaskan cara berlatih dan memakai tutor AI.
