# Pemecahan masalah

Salin gejala dan pesan asli, lalu pilih baris yang paling mendekati.
Tulis keluaran yang diharapkan, data masukan, dan perintah yang dapat
mengulang masalah. Periksa satu dugaan setiap kali agar hasilnya bisa
dibandingkan.

| Gejala | Dugaan pertama | Cara memeriksa | Perbaikan dan bukti |
|---|---|---|---|
| `command not found: node` atau `cargo` | Alat belum terpasang atau belum ada di `PATH` | Buka terminal baru, jalankan `command -v node` atau `command -v cargo`, lalu cek versi | Ikuti [standar lingkungan](../docs/computer-science/standar-lingkungan.md) atau [instalasi Rust](../lessons/09-rust/01-tipe-dan-cargo.md). Ulangi pemeriksaan versi. |
| `MODULE_NOT_FOUND` | Direktori kerja, jalur impor, atau dependensi keliru | Jalankan `pwd`, lalu bedakan nama paket dengan berkas lokal | Betulkan jalur atau pasang paket dari direktori yang punya `package.json`, lalu ulang perintah awal. |
| `SyntaxError` | Parser gagal membaca satu bagian kode | Baca berkas, baris, dan bagian sebelum penunjuk. Jalankan `node --check JALUR` untuk JavaScript biasa. | Betulkan delimiter atau struktur, lalu jalankan pemeriksaan dan uji. |
| `TypeError` atau galat tipe TypeScript | Nilai aktual berbeda dari kontrak | Periksa `typeof` atau tipe yang dilaporkan kompiler. Telusuri tempat nilai dibuat. | Betulkan asal nilai atau tambahkan pemeriksaan yang sesuai. Uji nilai normal dan salah. |
| Keluaran salah tanpa galat | Rumus, pembagi, batas, atau keadaan awal keliru | Buat masukan kecil, prediksi, lalu lihat variabel pada breakpoint | Perbaiki penyebab dan simpan uji regresi. [Latihan debugger](../labs/programming/debugging/README.md) |
| `ECONNREFUSED` atau waktu tunggu habis | Proses tujuan belum siap, alamat salah, atau jaringan putus | Periksa alamat, port, `docker compose ps`, dan log layanan sendiri | Mulai atau betulkan layanan, lalu periksa status dan ulang permintaan. |
| HTTP 400, 401, 403, atau 500 | Masukan, identitas, hak akses, atau galat internal | Periksa kontrak permintaan, status respons, dan log lokal. Samarkan data rahasia. | Perbaiki pada lapisan pemilik keputusan dan uji respons yang tepat. [Penilaian keamanan](../assessments/keamanan.md) |
| Basis data gagal melihat perubahan | Koneksi, skema, atau transaksi berbeda | Cocokkan nama basis data dan versi migrasi. Periksa apakah transaksi sudah dikendalikan dan diselesaikan. | Perbaiki koneksi atau migrasi di basis data uji. Uji operasi dan kegagalannya. |
| Build lokal lulus tetapi rilis gagal | Versi alat, variabel, atau artefak berbeda | Cocokkan versi dan log tahap build serta rilis. Periksa keberadaan variabel tanpa mencetak nilainya. | Bangun ulang dari konfigurasi yang tercatat atau pulihkan versi stabil dan ulang pemeriksaan layanan. |
| Fitur terasa lambat | Waktu terpakai di jaringan, pengolahan, atau penggambaran | Ukur satu alur dengan tab Network atau profiler. Catat beban dan kondisi uji. | Perbaiki bagian yang terukur dominan, lalu bandingkan metrik dengan kondisi uji yang sama. |
| Rust menolak referensi yang dipakai | Kepemilikan berpindah atau pinjaman bertumpang tindih | Baca lokasi pemilik, titik pinjam, dan pemakaian terakhir pada galat kompiler | Atur kembali cara meminjam atau memiliki data. Ulangi `cargo check` dan `cargo test`. [Pelajaran kepemilikan](../lessons/09-rust/02-kepemilikan-pinjaman-dan-lifetime.md) |

## Menelusuri dari VS Code

Buka berkas JavaScript, pilih **Run and Debug**, lalu pilih konfigurasi
**Akademi: jalankan berkas JavaScript aktif**. Klik di kiri nomor baris untuk
memasang breakpoint, yaitu titik jeda eksekusi. Periksa:

- **Variables**, untuk nilai saat ini.
- **Call Stack**, untuk urutan fungsi yang membawa eksekusi ke titik jeda.
- **Step Over**, untuk menjalankan baris tanpa masuk ke fungsi yang dipanggil.
- **Step Into**, untuk melihat fungsi yang dipanggil.

Tutup diagnosis dengan tiga baris di catatan. Tulis penyebab, perubahan,
dan hasil uji. Jika dugaan pertama salah, catat bukti yang membantahnya.
[Dokumentasi penelusuran Node.js di VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)
