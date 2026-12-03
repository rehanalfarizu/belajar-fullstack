# Proyek akhir — Satu alur kerja untuk usaha nyata

**ID `proyek-akhir` · Prasyarat `next`, `desain-sistem`, `audit-aman`, `operasi`, dan `portofolio`**

Pilih usaha yang kamu kenal. Wawancarai satu calon pengguna dengan
izinnya dan temukan satu pekerjaan berulang, misalnya pencatatan
stok atau pesanan. Gunakan data sintetis sepanjang pengembangan.
Tuliskan ukuran keberhasilan yang bisa diperagakan, misalnya petugas
dapat menjawab satu pertanyaan kerja dari catatan yang dibuat.

## Urutan pengembangan

1. Tulis kebutuhan, aktor, aturan, dan satu alur utama. Sertakan satu
   keadaan gagal yang perlu dipahami pengguna.
2. Rancang antarmuka, kontrak API, model data, dan batas akses. Catat
   satu keputusan arsitektur dan alternatifnya.
3. Kerjakan satu potongan yang melewati antarmuka, API, dan basis data.
   Jalankan uji normal, kondisi tepi, hak akses, dan regresi.
4. Lakukan tinjauan kode dan keamanan. Gunakan log yang dapat ditelusuri
   dan sanitasi galat untuk pengguna.
5. Rilis ke lingkungan uji. Ukur indikator layanan, buat cadangan data
   uji, lalu buktikan pemulihannya dalam lingkungan terpisah.
6. Siapkan README, dokumentasi API, prosedur operasi, dan demo. Catat
   masukan calon pengguna serta perbaikan berikutnya.

Untuk tiap pencapaian, simpan tautan implementasimu, satu keputusan dan
alasannya, perintah uji, serta hasil uji yang gagal dan lulus. Minta tinjauan
sebelum menambah fitur. Tutor boleh memeriksa dan memberi petunjuk sesuai
[Mode Pelajar](../../AGENTS.md#mode-pelajar). Pelajar menetapkan kebutuhan,
memilih rancangan, dan menulis implementasinya.

## Bukti kelulusan

| Aspek | Yang diperagakan |
|---|---|
| Kebutuhan | Satu alur membantu pekerjaan yang benar-benar dilakukan pengguna |
| Implementasi | Data tersimpan, peran terpisah, dan keadaan gagal mudah dipahami |
| Mutu | Uji otomatis, tinjauan, dan tindakan perbaikan dapat diulang |
| Operasi | Pemeriksaan kesehatan, log, cadangan, dan pemulihan versi tersedia |
| Komunikasi | Bisa menjelaskan pilihan desain, dampak, dan batas sistem tanpa membaca naskah |

Gunakan [templat proyek](../../templates/README.md#proyek) untuk laporan dan
[panduan portofolio](../../career/README.md) untuk menyiapkan demo.
