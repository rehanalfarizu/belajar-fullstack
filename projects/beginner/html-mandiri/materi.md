# Bab 16. Proyek Mandiri: Website Profil Usaha Nyata

> Prasyarat: semua bab sebelumnya, terutama [Bab 15](../../../lessons/05-frontend/html/bab-15-proyek-latihan/materi.md). Bab ini tidak punya kode contoh dan tidak punya kunci jawaban.

Semua latihan sebelumnya punya soal yang jelas dan kunci. Pekerjaan sungguhan tidak begitu: kebutuhan
datang dari orang yang bukan programmer, tidak lengkap, dan tidak ada kunci jawaban. Proyek ini melatih
persis itu.

## Brief

Pilih satu usaha kecil **nyata** di sekitarmu yang belum punya website: warung makan, laundry,
fotokopi, bengkel, toko kue rumahan, atau usaha keluarga sendiri. Minta waktu 10–15 menit untuk ngobrol
dengan pemiliknya. Tanyakan:

1. Apa yang paling sering ditanyakan pelanggan? (jam buka, harga, lokasi, cara pesan)
2. Produk atau layanan apa yang paling ingin ditonjolkan?
3. Bagaimana pelanggan biasanya menghubungi? (WhatsApp, telepon, datang langsung)

Dari jawaban itu, buat website profil usahanya. Kelas ini hanya HTML, jadi tampilannya masih polos. Di
Kelas CSS (bab 16) website yang sama akan diberi tampilan dan ditunjukkan ke pemiliknya.

## Yang wajib ada

- [ ] Minimal tiga halaman: beranda, produk/layanan, kontak, dengan menu yang sama di setiap halaman
- [ ] Isi berasal dari wawancara, bukan teks contoh (tulis ringkasan wawancara di catatan proses)
- [ ] Daftar harga atau layanan dalam tabel yang benar (caption, thead, scope)
- [ ] Kontak: tautan `tel:` dan tautan WhatsApp (`https://wa.me/62...`), alamat, dan peta (iframe dengan `title`)
- [ ] Minimal tiga foto milik usaha itu atau foto sendiri, dengan `alt` yang menjelaskan isi foto
- [ ] `head` lengkap di setiap halaman: `title` berbeda, `meta description`, Open Graph
- [ ] Lolos `html-validate` dan Lighthouse Accessibility 100 di semua halaman

## Batasan

- Hanya HTML, tanpa CSS dan JavaScript. Kelas berikutnya yang memberi tampilan.
- Minta izin pemilik sebelum memotret dan memasang nomor teleponnya.
- Tanpa template dan tanpa menyalin kode dari website lain.

## Cara mengerjakan

1. Wawancara pemilik usaha. Tulis jawabannya di catatan proses bagian 1.
2. Sketsa struktur setiap halaman di kertas: heading apa saja, urutannya.
3. Tulis HTML halaman beranda dulu sampai lolos validator, baru halaman lain.
4. Uji dengan keyboard saja dan dengan Lighthouse.
5. Tunjukkan ke pemilik usaha (boleh dari laptop). Tanyakan: "Apa yang kurang?" Catat jawabannya.

Kerjakan di folder [`latihan/`](latihan/). Isi [`latihan/catatan-proses.md`](latihan/catatan-proses.md)
**sambil** bekerja.

## Aturan

- Tidak ada kunci jawaban. Yang ada adalah [rubrik penilaian](kunci.md): pakai untuk menilai hasilmu sendiri.
- AI tidak boleh menulis kode untukmu. Boleh dipakai **setelah** selesai untuk mereview, dengan aturan di
  `START-HERE.md`.
- Macet? Kembali ke bab yang terkait. Setiap kebutuhan di brief sudah pernah kamu latih.
- Commit setiap selesai satu bagian, dengan pesan yang menjelaskan apa yang berubah.

## Bukti selesai

Proyek ini selesai kalau semua kotak di "Yang wajib ada" tercentang, skor rubrik minimal 80%, dan
`latihan/catatan-proses.md` terisi. Proyek ini layak masuk portofolio: taruh di repo GitHub terpisah dan
tulis README singkat.
