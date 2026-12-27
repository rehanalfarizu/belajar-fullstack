# Kurikulum Akademi Rekayasa Perangkat Lunak

Mulai kegiatan dasar dari [paket siklus praktik](labs/fundamentals/siklus/README.md).
[Audit cakupan](academy/AUDIT-PRAKTIK.md) menunjukkan kegiatan yang masih perlu dilengkapi.

Gunakan [Mulai di Sini](START-HERE.md) untuk membuka sesi dan [Peta Belajar](LEARNING-ROADMAP.md) untuk memahami urutan serta pilihan jalur. Jalankan `npm run belajar -- daftar` untuk melihat aktivitas yang prasyaratnya sudah dibuktikan.

Setiap baris punya ID untuk pencatatan kemajuan. Prasyarat dianggap terpenuhi ketika tingkat 4 atau lebih tercatat dengan bukti. Detail tingkat dan cara mencatatnya ada di [panduan kemajuan](progress/README.md).

## A. Ilmu komputer dan dasar pemrograman

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `komputer` · [Komputer, berkas, proses, dan terminal](labs/fundamentals/siklus/komputer/README.md) | Pelajaran | Mulai di sini | Jalankan program dari akar repositori. Jelaskan beda berkas, mesin eksekusi, proses, dan keluaran. |
| `git` · [Riwayat perubahan dengan Git](lessons/00-computing-fundamentals/git/README.md) | Laboratorium | `komputer` | Tunjukkan satu perubahan dari diff ke commit dan jelaskan cara membaca riwayatnya. |
| `berpikir` · [Dekomposisi, pseudocode, dan tabel telusur](labs/fundamentals/siklus/berpikir/README.md) | Pelajaran | `komputer` | Tulis masukan, aturan, keluaran, pseudocode, dan tiga kasus yang dapat diuji. |
| `javascript-pertama` · [Menjalankan JavaScript dan membaca hasil](labs/fundamentals/siklus/javascript-pertama/README.md) | Pelajaran | `berpikir` | Jalankan contoh dengan Node.js dan di peramban. Jelaskan tempat keluaran dan pesan galat muncul. |
| `variabel` · [Variabel, tipe, dan konversi](labs/fundamentals/siklus/variabel/README.md) | Pelajaran | `javascript-pertama` | Prediksi hasil dari dua tipe masukan dan jelaskan kapan konversi terjadi. |
| `kondisi` · [Percabangan dan aturan](labs/fundamentals/siklus/kondisi/README.md) | Pelajaran | `variabel` | Selesaikan satu aturan dengan dua nilai batas dan jelaskan cabang yang dipilih. |
| `perulangan` · [Perulangan dan akumulator](labs/fundamentals/siklus/perulangan/README.md) | Pelajaran | `kondisi` | Prediksi nilai akumulator per putaran, lalu jalankan contoh dan bandingkan. |
| `fungsi` · [Fungsi, nilai kembali, dan scope](labs/fundamentals/siklus/fungsi/README.md) | Pelajaran | `perulangan` | Tulis fungsi tanpa contoh, uji hasilnya, dan jelaskan beda return dengan console.log. |
| `koleksi` · [Array dan objek](labs/fundamentals/siklus/koleksi/README.md) | Pelajaran | `fungsi` | Telusuri array objek secara manual dan jelaskan nilai yang dibaca atau diubah. |
| `algoritma` · [Algoritma dan kasus tepi](labs/fundamentals/stock-summary/README.md) | Laboratorium | `koleksi` | Lulus uji ringkasan stok dengan masukan kosong, stok nol, dan beberapa kategori. |
| `baca-kode` · [Membaca kode dan membuat tabel telusur](lessons/01-computational-thinking/konsep/02-membaca-kode/teori.md) | Pelajaran | `fungsi` | Telusuri satu fungsi baris demi baris, prediksi nilai dan keluaran, lalu periksa tebakan. |
| `debug` · [Membaca kode dan melacak galat](labs/programming/debugging/README.md) | Laboratorium | `baca-kode` | Reproduksi galat, uji dua dugaan, perbaiki penyebabnya, dan jalankan uji regresi. |
| `fondasi` · [Uji mandiri fondasi](labs/fundamentals/siklus/fondasi/README.md) | Penilaian | `algoritma`, `debug` | Kerjakan dari berkas kosong, lulus rubrik, dan sertakan tabel telusur serta hasil uji. |

## B. Pengembangan fullstack

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `html` · [HTML semantik dan aksesibilitas](lessons/05-frontend/html/README.md) | Pelajaran | Mulai di sini | Buat satu halaman dengan struktur semantik dan periksa navigasinya dengan papan ketik. |
| `css` · [CSS dan tata letak responsif](lessons/05-frontend/css/README.md) | Pelajaran | `html` | Buktikan halaman dapat dipakai pada ukuran sempit dan lebar. |
| `dom` · [DOM, event, formulir, dan penyimpanan lokal](lessons/03-javascript/bab-09-dom/materi.md) | Pelajaran | `html`, `fungsi`, `koleksi` | Hubungkan formulir ke tampilan dan beri respons untuk masukan tidak valid. |
| `asinkron` · [Promise dan pengambilan data](lessons/03-javascript/bab-13-asynchronous-dan-fetch/materi.md) | Pelajaran | `dom` | Peragakan keadaan memuat, kosong, berhasil, dan gagal. |
| `typescript` · [TypeScript dan pemodelan data](lessons/04-typescript/README.md) | Laboratorium | `fungsi`, `koleksi` | Lulus pemeriksaan tipe strict dan jelaskan bagaimana tipe union menangani beberapa keadaan. |
| `react` · [Aplikasi perpustakaan dengan React](lessons/05-frontend/react/bab-12-proyek-perpustakaan/materi.md) | Proyek | `css`, `asinkron`, `typescript` | Buktikan alur pencarian dan peminjaman melalui pengujian komponen. |
| `node-http` · [Node.js, HTTP, permintaan, dan respons](lessons/06-backend/nodejs/bab-03-http-tanpa-framework/materi.md) | Pelajaran | `fungsi`, `koleksi` | Jelaskan metode, URL, header, badan, dan status pada satu pertukaran HTTP. |
| `express` · [Express dan middleware](lessons/06-backend/nodejs/bab-04-express-routing/materi.md) | Pelajaran | `node-http` | Implementasikan endpoint dengan status berhasil, data salah, dan sumber daya tidak ditemukan. |
| `postgresql` · [SQL, relasi, dan transaksi PostgreSQL](lessons/07-databases/README.md) | Pelajaran | `node-http` | Buktikan constraint, satu JOIN, dan perubahan yang dibatalkan ketika transaksi gagal. |
| `api-perpustakaan` · [API perpustakaan, autentikasi, dan otorisasi](lessons/06-backend/nodejs/bab-14-proyek-perpustakaan/materi.md) | Proyek | `express`, `postgresql`, `validasi` | Jalankan uji API dan tunjukkan pemeriksaan hak akses pada data pinjaman. |
| `next` · [Next.js dan batas server–klien](lessons/05-frontend/nextjs/README.md) | Pelajaran | `react`, `node-http` | Jelaskan tempat data dibaca dan kapan HTML dihasilkan pada dua halaman. |
| `laravel` · [Backend alternatif dengan kontrak API yang sama](docs/backend/laravel/README.md) | Pelajaran | `react`, `api-perpustakaan` | Tunjukkan satu perbandingan respons API Laravel dan Node dari antarmuka yang sama. |
| `vue` · [Frontend alternatif dengan Vue](docs/frontend/vue/teori/README.md) | Pelajaran | `css`, `asinkron` | Bandingkan satu komponen dengan state dan peristiwa di dua kerangka kerja. |

## C. Rust dan pemrograman sistem

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `rust-dasar` · [Cargo, tipe, dan ekspresi Rust](lessons/09-rust/01-tipe-dan-cargo.md) | Pelajaran | `fondasi` | Jalankan contoh Cargo, prediksi hasilnya, dan jelaskan nilai hasil ekspresi tanpa titik koma. |
| `rust-ownership` · [Ownership, borrowing, dan lifetime](lessons/09-rust/02-kepemilikan-pinjaman-dan-lifetime.md) | Pelajaran | `rust-dasar` | Jelaskan move, pinjaman bersama, pinjaman mutabel, dan masa hidup referensi dengan contoh sendiri. |
| `rust-result` · [Result, Option, dan pemrosesan berkas](lessons/09-rust/03-galat-dan-berkas.md) | Pelajaran | `rust-ownership` | Gunakan Result untuk membedakan berkas gagal dibaca dari isi berkas yang tidak valid. |
| `rust-cli` · [Program baris perintah untuk ringkasan stok](labs/rust/README.md) | Proyek | `rust-result` | Uji masukan valid, kosong, serta baris rusak dengan Cargo dan peragakan program di terminal. |
| `rust-thread` · [Thread, message passing, dan urutan hasil](lessons/10-systems-programming/konkurensi.md) | Laboratorium | `rust-cli` | Jelaskan bagaimana pekerjaan dibagi, bagaimana galat dikembalikan, dan kapan hasil dapat diurutkan. |

## D. Rekayasa perangkat lunak dan arsitektur

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `arsitektur` · [Batas modul, kontrak, dan keputusan desain](lessons/11-architecture/README.md) | Pelajaran | `api-perpustakaan` | Buat catatan keputusan arsitektur mengenai batas logika bisnis dan penyimpanan, beserta uji dampaknya. |
| `desain-sistem` · [Desain sistem dan perkiraan kapasitas](labs/systems/desain-sistem/README.md) | Proyek | `arsitektur`, `pengujian` | Susun desain dengan proyeksi beban, titik gagal, target tingkat layanan, dan strategi pemulihan. |

## E. Keamanan perangkat lunak

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `validasi` · [Validasi masukan dan penanganan galat](labs/security/validasi/README.md) | Laboratorium | `kondisi` | Lulus uji kontrak masukan dan pastikan pesan publik tidak mengandung nilai yang ditolak. |
| `keamanan-arsitektur` · [Modul keamanan dan arsitektur software](labs/security/keamanan-arsitektur/README.md) | Laboratorium | `asinkron`, `postgresql` | Lulus uji 13 bab, lalu serahkan laporan audit, dua catatan keputusan arsitektur, dan bukti sebelum serta sesudah perbaikan. |
| `audit-aman` · [Tinjauan defensif dan bukti perbaikan](assessments/keamanan.md) | Penilaian | `api-perpustakaan`, `pengujian` | Catat aset dan risiko, verifikasi kontrol, perbaiki satu temuan di kode sendiri, dan simpan uji regresi. |

## F. DevOps, cloud, dan infrastruktur

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `docker` · [Container, konfigurasi, dan kesehatan layanan](lessons/13-devops/docker/README.md) | Pelajaran | `komputer`, `node-http` | Jelaskan proses utama container dan buktikan layanan sehat pada lingkungan lokal. |
| `ci` · [Integrasi berkelanjutan dan rilis](lessons/13-devops/ci-cd/README.md) | Pelajaran | `git`, `docker`, `pengujian` | Tunjukkan uji otomatis pada perubahan dan prosedur kembali ke versi sebelumnya. |
| `operasi` · [Pemantauan, cadangan, dan pemulihan](lessons/13-devops/operasi/README.md) | Pelajaran | `ci` | Latih pemulihan cadangan pada data uji dan catat indikator kesehatan layanan. |

## G. Pengujian dan mutu

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `pengujian` · [Uji unit, integrasi, dan regresi](lessons/08-software-engineering/testing/README.md) | Pelajaran | `fungsi`, `debug` | Tunjukkan uji yang gagal sebelum perbaikan, lalu lulus setelah penyebab diperbaiki. |
| `uji-frontend` · [Uji komponen dan alur pengguna](labs/frontend/pengujian/README.md) | Laboratorium | `react`, `pengujian` | Uji satu alur utama dan satu keadaan gagal melalui perilaku yang dilihat pengguna. |

## H. Rekayasa AI dan keamanan AI

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `ai-evaluasi` · [Evaluasi keluaran AI dan batas kepercayaan](labs/ai-engineering/evaluasi/README.md) | Laboratorium | `arsitektur`, `validasi` | Jalankan pengujian pada respons tiruan dan jelaskan kapan keputusan harus dialihkan ke manusia. |

## I. Karier dan kesiapan profesional

| ID dan aktivitas | Jenis | Prasyarat | Bukti yang ditunjukkan |
|---|---|---|---|
| `portofolio` · [Portofolio, wawancara, dan tinjauan kode](lessons/15-career/README.md) | Penilaian | `fondasi` | Siapkan demo, satu catatan keputusan, dan penjelasan kode program tanpa bantuan langsung. |
| `proyek-akhir` · [Proyek akhir untuk kebutuhan usaha nyata](projects/capstone/README.md) | Proyek | `next`, `desain-sistem`, `audit-aman`, `operasi`, `portofolio` | Tunjukkan alur pengguna, uji, keamanan, pemulihan, dokumentasi, dan pertanggungjawaban keputusan. |

Lihat [pengembangan berikutnya](academy/ANTRIAN.md) untuk materi yang masih perlu dibangun atau dilengkapi.
