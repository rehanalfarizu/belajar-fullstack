# Bab 14. Proyek Mandiri: Aplikasi Kasir dan Dasbor untuk Usaha Nyata

> Prasyarat: bab 1–12, dan proyek mandiri Kelas Node
> ([bab 16](../../../level-2-backend-nodejs/kelas-node/bab-16-proyek-mandiri/materi.md)). Bab ini tidak punya
> kode contoh dan tidak punya kunci jawaban.

## Brief

Usaha yang sama sejak Kelas HTML. Di Kelas Node kamu membuat API kas dan stok. Sekarang buat aplikasi yang
benar-benar dipakai: **layar kasir** untuk mencatat penjualan dengan cepat di HP, dan **dasbor** untuk
pemilik melihat keadaan usahanya.

## Yang wajib ada

- [ ] Login dengan akun pemilik dan kasir dari API-mu; tampilan menyesuaikan peran.
- [ ] Layar kasir: cari barang, tambah ke keranjang (reducer, bab 8), ubah jumlah, total otomatis, simpan
  penjualan ke API. Stok yang tidak cukup ditolak dengan pesan yang jelas.
- [ ] Catat pengeluaran.
- [ ] Dasbor pemilik: ringkasan hari ini dan bulan ini (masuk, keluar, selisih dalam Rupiah), barang terlaris,
  dan barang yang stoknya hampir habis.
- [ ] Riwayat transaksi dengan filter tanggal di alamat (bab 7.3).
- [ ] Empat keadaan di setiap pengambilan data. Satu `api.js`.
- [ ] Minimal 15 uji Vitest: reducer keranjang, `api.js`, dan alur kasir dengan API tiruan.
- [ ] Nyaman dipakai dengan satu tangan di HP: tombol besar, angka mudah dibaca.
- [ ] Dipakai pemilik atau kasir sungguhan minimal tiga hari, dan tanggapannya dicatat.

## Batasan

- React, React Router, dan pustaka yang sudah dipakai di kelas ini. Pustaka grafik boleh (misalnya Recharts),
  dengan alasan tertulis di catatan proses.
- Total di layar hanya perkiraan; angka resmi selalu dari jawaban API (Kelas Node bab 16: total dihitung
  server).

## Cara mengerjakan

1. Tanyakan ke kasir: barang apa yang paling sering dijual, dan berapa detik waktu yang wajar untuk satu
   transaksi. Ukur cara mereka sekarang.
2. Sketsa layar kasir di kertas, uji ke kasirnya dengan menunjuk-nunjuk kertas, baru menulis kode.
3. Mulai dari `api.js` dan reducer keranjang beserta ujinya, lalu layar kasir, lalu dasbor.
4. Ukur ulang waktu satu transaksi dengan aplikasimu. Targetnya lebih cepat dari cara lama.

Kerjakan di [`latihan/`](latihan/) atau repo terpisah. Isi [`latihan/catatan-proses.md`](latihan/catatan-proses.md)
**sambil** bekerja.

## Aturan

- Tidak ada kunci jawaban. Yang ada adalah [rubrik penilaian](kunci.md).
- AI tidak boleh menulis kode untukmu. Boleh dipakai **setelah** selesai untuk mereview, dengan aturan di
  `MULAI-DI-SINI.md`.
- Proyek bab 12 adalah contoh terlengkap untuk hampir semua kebutuhan di atas.

## Bukti selesai

Semua kotak tercentang, skor rubrik minimal 80%, catatan proses terisi. Bersama API dari Kelas Node, ini satu
produk utuh untuk portofolio: dua repo (atau satu repo dengan dua folder) dengan README yang menjelaskan cara
menjalankan keduanya.
