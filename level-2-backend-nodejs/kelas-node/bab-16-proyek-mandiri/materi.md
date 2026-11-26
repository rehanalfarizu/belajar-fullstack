# Bab 16. Proyek Mandiri: API Kas dan Stok untuk Usaha Nyata

> Prasyarat: bab 1–14, dan proyek mandiri Kelas JavaScript
> ([bab 18](../../../level-1-dasar-web/kelas-javascript/bab-18-proyek-mandiri/materi.md)). Bab ini tidak punya
> kode contoh dan tidak punya kunci jawaban.

## Brief

Lanjutan proyek mandiri sebelumnya: usaha yang sama. Pencatat kas di Kelas JavaScript menyimpan data di
`localStorage`, sehingga hanya ada di satu HP. Pemiliknya mungkin sudah bertanya: "Bisa dibuka dari HP
karyawan juga?", "Kalau HP-ku hilang, datanya ikut hilang?", "Bisa sekalian catat stok barang?"

Buat backend yang menjawab pertanyaan itu: data di database, bisa diakses dari beberapa perangkat, ada
pemilik dan kasir dengan hak berbeda, dan stok barang berkurang otomatis saat ada penjualan.

## Yang wajib ada

- [ ] Login dengan dua peran: **pemilik** (semua akses) dan **kasir** (catat transaksi, lihat stok).
- [ ] Barang: nama, harga jual, stok, satuan. Hanya pemilik yang boleh menambah atau mengubah.
- [ ] Transaksi masuk (penjualan) berisi satu atau lebih barang. Total dihitung server dari harga di
  database, **bukan** dari angka yang dikirim aplikasi. Stok berkurang dalam satu transaksi database, dan
  ditolak kalau stok tidak cukup.
- [ ] Transaksi keluar (pengeluaran) dengan kategori, nominal, catatan.
- [ ] Ringkasan harian dan bulanan: total masuk, keluar, selisih, dan barang terlaris (hanya pemilik).
- [ ] Riwayat transaksi dengan filter tanggal, dan siapa yang mencatat.
- [ ] Validasi Zod di semua masukan, error dengan format yang sama di seluruh API.
- [ ] Struktur routes → service → repository, query berparameter, password di-hash.
- [ ] Minimal 15 uji `node:test` yang lulus, termasuk uji penjualan bersamaan untuk stok terakhir dan uji
  bahwa kasir tidak bisa membuka ringkasan.
- [ ] Data kas dari `localStorage` (ekspor JSON di Kelas JavaScript) bisa diimpor sekali lewat skrip.
- [ ] `README.md` berisi cara menjalankan, daftar endpoint, dan contoh `curl`.

## Batasan

- Express 5, PostgreSQL, Zod, `pg` tanpa ORM. Tidak ada paket lain tanpa alasan tertulis di catatan proses.
- Uang disimpan sebagai **bilangan bulat rupiah** (`INTEGER` atau `BIGINT`), bukan desimal. Cari tahu
  sendiri kenapa angka desimal berbahaya untuk uang, dan tulis jawabannya di catatan proses.
- Belum perlu online. Cukup berjalan di laptop. Frontend-nya dibuat di Kelas React atau Kelas Fullstack.

## Cara mengerjakan

1. Tunjukkan rancangan tabel (gambar di kertas pun boleh) ke pemilik usaha: apakah sesuai dengan cara
   mereka bekerja? Contoh: apakah harga bisa berubah, dan kalau berubah, apakah transaksi lama ikut
   berubah? (Petunjuk: simpan harga saat transaksi terjadi di baris transaksinya.)
2. Tulis `CREATE TABLE` dan data contoh dalam satu file `.sql` seperti `data/perpustakaan.sql`.
3. Mulai dari fitur barang, lalu login, lalu transaksi, lalu ringkasan. Uji setiap fitur sebelum lanjut.
4. Coba setiap endpoint dengan `curl` dan catat contohnya untuk README.
5. Minta seseorang (teman atau dosen) membaca kodemu dan mencoba merusaknya: mengirim data aneh, mengakses
   tanpa login, memakai akun kasir untuk hal pemilik.

Kerjakan di [`latihan/`](latihan/) atau di repo GitHub terpisah. Isi
[`latihan/catatan-proses.md`](latihan/catatan-proses.md) **sambil** bekerja.

## Aturan

- Tidak ada kunci jawaban. Yang ada adalah [rubrik penilaian](kunci.md): pakai untuk menilai hasilmu sendiri.
- AI tidak boleh menulis kode untukmu. Boleh dipakai **setelah** selesai untuk mereview, dengan aturan di
  `MULAI-DI-SINI.md`.
- Macet? Setiap kebutuhan di brief sudah pernah dilatih. Bab 14 adalah contoh terlengkap.
- Commit setiap selesai satu bagian, dengan pesan yang menjelaskan apa yang berubah.

## Bukti selesai

Proyek ini selesai kalau semua kotak di "Yang wajib ada" tercentang, skor rubrik minimal 80%, dan
`latihan/catatan-proses.md` terisi. Ini proyek backend pertama yang layak ditunjukkan saat melamar magang:
taruh di repo GitHub terpisah dengan README yang jelas.
