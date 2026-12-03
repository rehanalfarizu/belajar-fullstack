# Modul Keamanan Aplikasi Web

## Tujuan modul

Latih cara melindungi data dan membatasi akses di aplikasi web. Setelah
mengaudit proyek sendiri, jelaskan keputusanmu saat wawancara, misalnya cara
memvalidasi masukan, menyimpan hash kata sandi dengan bcrypt, dan melindungi
cookie sesi dengan atribut `HttpOnly`.

---

## OWASP Top 10 dalam Bahasa Sederhana

OWASP (Open Web Application Security Project) menerbitkan OWASP Top 10 untuk
membantu pengembang mengenali risiko keamanan aplikasi web. Tabel ini merangkum
edisi yang dipakai dalam modul.

| No | Risiko | Artinya |
|----|--------|---------|
| 1 | **Broken Access Control** | Pengguna biasa bisa membuka halaman khusus admin |
| 2 | **Cryptographic Failures** | Kata sandi disimpan sebagai teks biasa atau data sensitif tidak dienkripsi |
| 3 | **Injection** | Sistem salah memperlakukan data masukan sebagai bagian dari instruksi |
| 4 | **Insecure Design** | Desain awal melewatkan kendali keamanan yang dibutuhkan |
| 5 | **Security Misconfiguration** | Pengaturan bawaan atau pesan galat membocorkan informasi internal |
| 6 | **Vulnerable Components** | Aplikasi memakai versi pustaka yang memiliki kerentanan |
| 7 | **Identification Failures** | Percobaan masuk tidak dibatasi atau sesi tidak kedaluwarsa |
| 8 | **Software/Data Integrity** | Pembaruan dipasang tanpa memeriksa integritasnya |
| 9 | **Logging Failures** | Sistem tidak mencatat kejadian penting atau log membocorkan data sensitif |
| 10 | **SSRF** | Pemalsuan permintaan dari sisi server, sehingga server mengakses tujuan di luar kewenangannya |

---

## Urutan Belajar

Kerjakan secara berurutan. Setiap topik membangun di atas topik sebelumnya.

| No | Folder | Topik | Estimasi |
|----|--------|-------|----------|
| 1 | `01-kenapa-keamanan-penting/` | Cara berpikir tentang keamanan dan ringkasan OWASP | 2 jam |
| 2 | `02-validasi-input/` | Validasi di sisi klien dan server | 3-4 jam |
| 3 | `03-sql-injection/` | Apa, cara kerja, cara cegah | 4-5 jam |
| 4 | `04-autentikasi-dan-password/` | Hash kata sandi, sesi, dan token autentikasi JWT | 4-5 jam |
| 5 | `05-otorisasi-dan-akses/` | Siapa boleh apa | 3-4 jam |
| 6 | `06-xss-dan-csrf/` | XSS dan pemalsuan permintaan lintas situs (CSRF) | 4-5 jam |
| 7 | `07-konfigurasi-aman/` | Variabel lingkungan, header HTTP, dan dependensi | 3 jam |
| 8 | `08-proyek-akhir-audit/` | Audit aplikasi sendiri | 6-8 jam |

---

## Cara Pakai Modul Ini

Setiap folder topik berisi:

1. **README.md** — Penjelasan konsep dengan bahasa sehari-hari
2. **TUGAS.md** — Apa yang harus dikerjakan, langkah per langkah
3. **CHECKLIST.md** — Daftar periksa untuk menilai kemampuan sendiri
4. **kerjakan-di-sini/** — Folder kerja dengan berkas awal latihan

---

## ⚠️ Peringatan Penting

Beberapa contoh sengaja memuat kerentanan. Jalankan contoh di `localhost` dengan
data latihan. Gunakan contoh untuk mengenali dampak kerentanan, memperbaikinya,
dan memeriksa hasil perbaikan pada aplikasi sendiri.

---

## Setelah Selesai Modul Ini

Kamu akan bisa:
1. Menjelaskan OWASP Top 10 saat wawancara
2. Mengaudit aplikasi sendiri dengan daftar periksa keamanan
3. Menulis bagian "Keamanan yang Diterapkan" di README portofolio
4. Menjelaskan ancaman yang ditangani dan bukti bahwa perbaikannya bekerja
