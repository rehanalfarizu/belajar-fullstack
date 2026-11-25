# Soal Teori: Merancang Sistem

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Kebutuhan

Kamu diminta merancang sistem pendaftaran seminar kampus. Tulis tiga kebutuhan fungsional dan tiga
kebutuhan non-fungsional, dan dua pertanyaan yang akan kamu ajukan sebelum menggambar.

## Soal 2: Perkiraan

Seminar dengan 2.000 kursi dibuka pukul 10.00. Perkirakan 15.000 mahasiswa mencoba mendaftar dalam
5 menit pertama, masing-masing rata-rata 4 request.

a. Berapa request per detik rata-rata dalam 5 menit itu?
b. Masalah utama sistem ini lebih ke skala atau ke kebenaran data? Jelaskan.

## Soal 3: Kursi terakhir

Bagaimana memastikan kursi tidak terjual lebih dari 2.000, walaupun banyak request datang bersamaan?
Sebutkan dua cara di level database.

## Soal 4: Komponen

Untuk setiap kebutuhan, komponen apa yang cocok?

a. Mengirim 2.000 email konfirmasi dengan tiket PDF.
b. Menyimpan foto bukti pembayaran yang diunggah peserta.
c. Halaman detail seminar dibuka ribuan kali per menit, isinya jarang berubah.
d. Aplikasi harus tetap hidup walaupun satu server mati.

## Soal 5: Stateless

Aplikasi menyimpan file unggahan di folder `uploads/` di server, dan session di file lokal. Lalu
ditambah server kedua di belakang load balancer. Sebutkan dua masalah yang muncul dan perbaikannya.

## Soal 6: Cache

Jumlah kursi tersisa ditampilkan di halaman seminar dan di-cache 60 detik. Apakah aman memakai nilai
cache ini untuk memutuskan apakah pendaftaran diterima? Jelaskan.

## Soal 7: Microservices?

Temanmu mengusulkan memecah aplikasi pendaftaran seminar menjadi 6 microservices sejak awal. Apa
tanggapanmu, dengan trade-off-nya?
