# Bab 16. Proyek Mandiri: Website UMKM Siap Dibuka di HP

> Prasyarat: semua bab sebelumnya. Bab ini tidak punya kode contoh dan tidak punya kunci jawaban.

Semua latihan sebelumnya punya soal yang jelas dan kunci. Pekerjaan sungguhan tidak begitu: kebutuhan
datang dari orang yang bukan programmer, tidak lengkap, dan tidak ada kunci jawaban. Proyek ini melatih
persis itu.

## Brief

Ini lanjutan proyek mandiri Kelas HTML (bab 16): website profil untuk satu usaha nyata di sekitarmu.
Pemiliknya akan membuka website itu **di HP-nya sendiri**, dan kemungkinan besar sebagian besar
pelanggannya juga memakai HP.

Kalau belum mengerjakan proyek mandiri HTML, kerjakan dulu, atau pakai HTML proyek perpustakaan dengan
konten usaha nyata.

Tugasmu: beri tampilan yang mencerminkan karakter usahanya (warung kopi berbeda dengan bengkel), cepat
dibuka, dan mudah dipakai dengan satu tangan. Lalu tunjukkan ke pemiliknya dan catat tanggapannya.

## Yang wajib ada

- [ ] Satu file CSS eksternal dengan variabel untuk semua warna dan ukuran
- [ ] Palet warna dan font yang dipilih dengan alasan (tulis di catatan proses), semua teks lolos kontras 4.5 : 1
- [ ] Mobile first: rapi di 360px tanpa scroll menyamping, juga rapi di 1280px
- [ ] Tombol aksi utama (misalnya "Pesan lewat WhatsApp" atau "Telepon") mudah dijangkau jempol, minimal 44px
- [ ] Galeri produk/layanan dengan grid `auto-fit`
- [ ] Fokus keyboard terlihat dan `prefers-reduced-motion` dihormati
- [ ] Lighthouse di mode Mobile: Accessibility 100, Performance minimal 90
- [ ] Online di GitHub Pages, dan pemilik usaha sudah membukanya di HP-nya

## Batasan

- Tanpa framework CSS (Bootstrap, Tailwind) dan tanpa template. Semua CSS ditulis sendiri.
- Gambar milik usaha itu atau foto sendiri, sudah diperkecil (maksimal sekitar 200 KB per gambar).
- Maksimal dua jenis font.

## Cara mengerjakan

1. Lihat lagi website HTML-mu di HP. Catat di catatan proses tiga hal yang paling mengganggu.
2. Pilih tiga sampai lima warna dan satu atau dua font. Cek kontras **sebelum** menulis CSS.
3. Sketsa tampilan HP dan laptop di kertas. Tentukan breakpoint.
4. Tulis CSS mobile first: variabel, reset, dasar, tata letak, komponen.
5. Uji di HP sungguhan (Live Server lewat Wi-Fi, Kelas HTML bab 13), lalu Lighthouse mode Mobile.
6. Online-kan di GitHub Pages. Kirim tautannya ke pemilik usaha, minta mereka membukanya di depanmu.
7. Catat tanggapan mereka apa adanya, perbaiki minimal dua hal, lalu online-kan lagi.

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
