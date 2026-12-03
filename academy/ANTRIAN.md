# Pengembangan akademi

## Prioritas konversi praktik

[Audit cakupan](AUDIT-PRAKTIK.md) mencatat titik masuk yang perlu diperbaiki.
Paket siklus fondasi sudah dapat dipakai. Untuk kegiatan lain, selesaikan
urutan berikut sebelum menandai langsung sebagai modul lengkap.

| Prioritas | Bagian berikutnya | Kriteria selesai |
|---|---|---|
| 1 | Git, logika, pembacaan kode, HTML, CSS, DOM dan asinkron | Berkas kerja aman, pembacaan dan prediksi, implementasi mandiri, gejala yang perlu diperbaiki, serta uji fungsi atau pemeriksaan aksesibilitas |
| 2 | TypeScript, React, Tailwind CSS, Next.js | Starter komponen atau aplikasi, uji tipe dan interaksi, skenario gagal, dan fitur mandiri yang dinilai |
| 3 | Node.js, Express, PostgreSQL, Prisma, NestJS | Starter API dan transaksi pada lingkungan uji, hasil kueri yang diverifikasi, regresi defensif, serta perubahan mandiri dari kontrak |
| 4 | Rust, Cargo, pemrograman sistem, Tokio, Axum, SQLx, dan Serde | Latihan kepemilikan dan diagnostik kompiler, pemroses berkas, uji Cargo, pemeriksaan format dan lint, serta layanan Rust bertahap |
| 5 | Arsitektur, desain sistem, Docker, dan CI/CD | Tugas perbaikan pada proyek lokal, kontrak komponen, bukti kegagalan, cadangan data sintetis, dan pemulihan |
| 6 | Keamanan perangkat lunak dan AI | Implementasi kendali defensif dan uji regresi untuk validasi, akses, sesi, pencatatan, serta batas izin dan peninjauan keluaran model |
| 7 | Karier dan proyek besar | Brief, kode awal, keputusan arsitektur, tahapan implementasi pelajar, uji penerimaan, dan peninjauan bukti |

Periksa terlebih dahulu bahan yang sudah ada. Pindahkan kunci yang
terlihat di alur utama ke langkah pembahasan setelah percobaan. Verifikasi
uji pada berkas kerja sementara agar solusi pemeriksaan tidak masuk ke
latihan pelajar.

Katalog mencatat kegiatan yang sudah bisa dibuka. Tabel ini merinci pendalaman
yang perlu dibangun setelah bagian awal setiap jalur terbukti dapat dipakai.

| Prioritas | Bidang | Pekerjaan berikutnya | Bukti selesai |
|---|---|---|---|
| 1 | A · Fondasi | Lanjutkan struktur data dari stack dan queue ke hash map, tree, graph, dan pemrograman dinamis. Tambah pembacaan biner, memori, proses, dan jaringan. | Uji untuk masukan kosong dan besar, tabel telusur, serta penjelasan kompleksitas waktu dan ruang. |
| 2 | B · Fullstack | Satukan CSS responsif dengan latihan Tailwind. Lengkapi Next.js, ORM Prisma, dan NestJS secara terpisah setelah prasyarat. | Alur perpustakaan end-to-end, transaksi teruji, serta kontrak API terdokumentasi. |
| 3 | C · Rust dan sistem | Lanjutkan koleksi, trait, generic, modul, kepemilikan pada data bersama, pengolahan berkas bertahap, dan pengukuran memori. Setelah itu bangun jalur async dengan Tokio, Axum, Serde, SQLx, dan Tracing. | Satu pemroses berkas berbatas memori dan satu API dengan uji; laporan performa dengan Criterion. Tambahkan perbandingan target native dan WebAssembly setelah dasar stabil. |
| 4 | D · Arsitektur | Perdalam pola desain, SOLID, arsitektur modular, komunikasi antarlayanan, antrean, idempotensi, dan konsistensi. | Catatan keputusan serta eksperimen kegagalan layanan yang dapat diulang. |
| 5 | E · Keamanan | Tambahkan pemeriksaan sesi, otorisasi, kerahasiaan data, dependensi, dan konfigurasi rilis ke setiap proyek utama. | Matriks akses, uji regresi, dan laporan kontrol dengan bukti dari aplikasi sendiri. |
| 6 | F · Operasi | Lengkapi Linux, jaringan, konfigurasi, build, rilis, pengamatan sistem, cadangan, dan latihan pemulihan pada lingkungan uji. | Pipeline yang menguji perubahan dan catatan pemulihan yang dibuktikan dengan data uji. |
| 7 | G · Mutu | Tambahkan uji kontrak, pengujian hasil migrasi, uji aksesibilitas, dan uji beban untuk proyek terpadu. | Satu pengujian gagal sebelum perbaikan, lulus sesudahnya, serta bisa diulang oleh orang lain. |
| 8 | H · AI | Lanjutkan pemilihan tugas AI, integrasi melalui antarmuka penyedia, penelusuran sumber, evaluasi data uji, biaya, dan pemantauan keluaran. | Rekaman kualitas keluaran, pembatasan fungsi, serta keputusan manusia untuk kasus di luar cakupan. |
| 9 | I · Karier | Tambahkan simulasi wawancara dan proyek akhir dari kebutuhan usaha yang dipilih pelajar. | Demo, test, keputusan arsitektur, laporan keamanan, rencana operasi, dan penjelasan mandiri. |

## Urutan pendalaman per bidang

- **A.** Setelah array dan pencarian linear, susun latihan stack, queue, linked
  list, hash map, set, tree, dan graph. Lanjutkan ke pengurutan, rekursi, pencarian
  biner, serta pemrograman dinamis. Bandingkan waktu dan ruang dengan data yang sama.
  Pada ilmu komputer, lanjutkan biner dan heksadesimal ke memori, sistem operasi,
  proses, thread, sistem berkas, DNS, TCP/IP, serta HTTP dan cara peramban bekerja.
- **B.** Dari HTML, CSS, dan TypeScript lanjutkan ke aksesibilitas, penggambaran
  antarmuka, formulir, dan state React. Dari Express lanjutkan ke pengelolaan
  sesi, antrean tugas, cache, WebSocket, pembatasan permintaan, dan versi API.
  Dalami normalisasi, indeks, transaksi ACID, migrasi, dan kueri sebelum ORM.
  Pelajari kontrak OpenAPI dan webhook sebelum membandingkan GraphQL dan gRPC.
- **C.** Dari CLI stok lanjutkan ke struct, enum, pattern matching, modul,
  koleksi dan iterator. Setelah itu latih trait, generic, penunjuk cerdas,
  alokasi, dan perancangan kepemilikan. Lanjutkan dari thread ke shared state,
  future, async, dan Tokio. Ukur performa sebelum mempelajari pinning,
  trait object, makro, FFI, dan prasyarat penggunaan `unsafe`. Hubungkan
  aplikasi ke HTTP dengan Axum, PostgreSQL dengan SQLx, dan antarmuka web
  melalui kontrak API. Akhiri dengan pemroses berkas konkuren, layanan Rust
  teruji, dan perbandingan JavaScript–Rust atau WebAssembly.
- **D.** Dari kebutuhan dan catatan keputusan lanjutkan ke perapian kode,
  prinsip SOLID, batas modul, pola desain, arsitektur berlapis dan heksagonal,
  pemodelan domain, monolit modular, peristiwa, dan sistem terdistribusi.
  Pilih pendekatan dengan mempertimbangkan konsistensi, latensi, biaya, dan
  kegagalan yang bisa dipulihkan.
- **E.** Terapkan pemeriksaan masukan, rahasia, sesi, hak akses, dan pencatatan
  minimum pada proyek web, Rust, data, dan AI. Tambahkan pemodelan ancaman,
  peninjauan dependensi dan konfigurasi, audit rilis, serta respons insiden.
  Gunakan hasil uji regresi dari kendali yang diperbaiki sebagai bukti.
- **F.** Kuasai shell Linux, izin berkas, proses, variabel lingkungan, dan
  jaringan. Lanjutkan ke image, volume, jaringan Docker, reverse proxy,
  build dan rilis otomatis. Pelajari mesin virtual, penyimpanan objek,
  penyeimbang beban, dan infrastruktur sebagai kode. Terraform dan
  Kubernetes masuk setelah operasi aplikasi di container dapat dijelaskan.
- **G.** Kerjakan unit, integrasi, kontrak API, regresi, dan pengujian
  end-to-end. Tambahkan data uji, tiruan dependensi, cakupan jalur penting,
  dan pengembangan yang dipandu tes. Setelah perilaku stabil, ukur kinerja
  dengan uji beban dan Criterion pada Rust.
- **H.** Dari respons tiruan, pelajari token, jendela konteks, embedding,
  pencarian semantik, dan RAG, yaitu penyusunan jawaban dengan mengambil
  rujukan lebih dulu. Lanjutkan ke API model, evaluasi keluaran, privasi,
  pertahanan terhadap instruksi tak tepercaya, perizinan alat, dan
  persetujuan manusia untuk tindakan yang berdampak.
- **I.** Setelah demo pertama, latih membaca repositori asing, memecah tugas,
  estimasi, kolaborasi lewat pull request, tinjauan kode, dan komunikasi
  desain. Simulasikan wawancara dari algoritma hingga desain sistem,
  lalu selesaikan proyek akhir yang bisa didemokan dan dipelihara.

Untuk melanjutkan implementasi, pilih baris pertama yang prasyarat teknisnya
terpenuhi. Gunakan templat di [panduan pengembangan materi](../templates/README.md).
Daftarkan materi yang sudah punya isi dan cara verifikasi ke `katalog.json`,
perbarui tautannya di [Kurikulum](../CURRICULUM.md), lalu jalankan `npm run validate`.
