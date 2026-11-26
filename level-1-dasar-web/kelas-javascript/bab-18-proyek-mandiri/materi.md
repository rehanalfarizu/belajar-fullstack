# Bab 18. Proyek Mandiri: Pencatat Kas untuk Usaha Nyata

> Prasyarat: semua bab sebelumnya, dan proyek mandiri Kelas HTML dan CSS. Bab ini tidak punya kode contoh dan tidak punya kunci jawaban.

Semua latihan sebelumnya punya soal yang jelas dan kunci. Pekerjaan sungguhan tidak begitu: kebutuhan
datang dari orang yang bukan programmer, tidak lengkap, dan tidak ada kunci jawaban. Proyek ini melatih
persis itu.

## Brief

Lanjutan proyek mandiri HTML dan CSS: usaha yang sama. Banyak usaha kecil mencatat pemasukan dan
pengeluaran di buku tulis, atau tidak mencatat sama sekali, sehingga tidak tahu untung atau rugi bulan ini.

Tanyakan ke pemiliknya: bagaimana mereka mencatat sekarang, jenis pengeluaran apa yang paling sering, dan
angka apa yang paling ingin mereka lihat setiap hari. Lalu buat aplikasi web sederhana yang bisa mereka pakai
di HP: catat transaksi dalam hitungan detik, dan lihat ringkasannya.

## Yang wajib ada

- [ ] Catat transaksi: jenis (masuk/keluar), nominal, kategori, catatan, tanggal (bawaan hari ini)
- [ ] Ringkasan hari ini dan bulan ini: total masuk, total keluar, selisih, dalam format Rupiah
- [ ] Daftar transaksi dengan filter tanggal/kategori, bisa dihapus dengan konfirmasi
- [ ] Data tersimpan di `localStorage`, dengan ekspor/impor JSON sebagai cadangan (bab 12 Level 3)
- [ ] Validasi masukan dengan pesan error yang aksesibel
- [ ] Logika (hitung ringkasan, saring, validasi) di modul terpisah dengan minimal 10 uji Node yang lulus
- [ ] Nyaman dipakai di HP dengan satu tangan, dan online di GitHub Pages
- [ ] Dipakai pemilik usaha minimal tiga hari, dan tanggapannya dicatat

## Batasan

- JavaScript murni, tanpa framework dan tanpa library selain yang ditulis sendiri.
- Data hanya di perangkat itu (belum ada server). Jelaskan batasan ini ke pemiliknya, dan kenapa ekspor cadangan penting.
- Tanpa `innerHTML` untuk data.

## Cara mengerjakan

1. Wawancara singkat: cara mencatat sekarang, kategori yang dipakai, angka yang paling penting.
2. Tulis bentuk data satu transaksi (objek) dan fungsi-fungsi logika yang dibutuhkan, dengan ujinya, **sebelum** membuat tampilan.
3. Buat tampilan HP lebih dulu: form catat cepat di atas, ringkasan, lalu daftar.
4. Sambungkan dengan modul: logika, simpan, tampilan, main.
5. Uji di HP sungguhan, online-kan, lalu minta pemilik memakainya selama tiga hari.
6. Catat tanggapan dan masalah selama dipakai, perbaiki minimal dua.

Kerjakan di folder [`latihan/`](latihan/). Isi [`latihan/catatan-proses.md`](latihan/catatan-proses.md)
**sambil** bekerja.

## Aturan

- Tidak ada kunci jawaban. Yang ada adalah [rubrik penilaian](kunci.md): pakai untuk menilai hasilmu sendiri.
- AI tidak boleh menulis kode untukmu. Boleh dipakai **setelah** selesai untuk mereview, dengan aturan di
  `MULAI-DI-SINI.md`.
- Macet? Kembali ke bab yang terkait. Setiap kebutuhan di brief sudah pernah kamu latih.
- Commit setiap selesai satu bagian, dengan pesan yang menjelaskan apa yang berubah.

## Bukti selesai

Proyek ini selesai kalau semua kotak di "Yang wajib ada" tercentang, skor rubrik minimal 80%, dan
`latihan/catatan-proses.md` terisi. Proyek ini layak masuk portofolio: taruh di repo GitHub terpisah dan
tulis README singkat.
