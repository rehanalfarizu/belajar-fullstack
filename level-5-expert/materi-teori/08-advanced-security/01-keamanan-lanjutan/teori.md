# Keamanan Lanjutan: Threat Modeling, Token, SSRF, dan Rantai Pasok

> Waktu baca: 30 menit. Prasyarat: [berpikir seperti penyerang](../../../../level-4-fullstack-integrasi/materi-teori/06-security/01-berpikir-seperti-penyerang/teori.md)
> dan [observability](../../07-observability-reliability/01-observability-dan-reliability/teori.md).
> Contoh dijalankan dengan Node 22 dan jsonwebtoken 9.

## Kenapa ini penting

Di Level 4 kamu belajar menambal celah yang umum: validasi, injection, XSS, CSRF, rate limit. Di level
ini fokusnya bergeser ke tiga hal yang membedakan developer menengah: **merancang** dengan keamanan
sejak awal, memahami celah yang lebih halus (token, SSRF, upload), dan menjaga **rantai pasok**
(library yang kamu pasang dan rahasia yang kamu kelola).

## Analogi: arsitek gedung

Satpam di pintu (validasi, rate limit) penting. Tapi arsitek yang baik juga memikirkan sejak gambar
pertama: pintu darurat, ruang brankas di mana, siapa yang memegang kunci induk, dan apa yang terjadi
kalau satu kunci hilang.

## 1. Threat modeling sederhana

Untuk setiap fitur baru, sebelum menulis kode, jawab empat pertanyaan:

1. **Apa yang sedang kita bangun?** Gambar alurnya: siapa, data apa, lewat mana.
2. **Apa yang bisa salah?** Pakai daftar pengingat **STRIDE**:

| Huruf | Ancaman | Contoh di fitur "reset password" |
|---|---|---|
| S | Spoofing (menyamar) | Meminta reset untuk email orang lain |
| T | Tampering (mengubah data) | Mengubah id pengguna di form reset |
| R | Repudiation (menyangkal) | Tidak ada catatan siapa mereset kapan |
| I | Information disclosure (bocor) | Pesan "email tidak terdaftar" membocorkan daftar email |
| D | Denial of service | Mengirim ribuan permintaan reset |
| E | Elevation of privilege (naik hak) | Token reset dipakai untuk akun admin |

3. **Apa yang kita lakukan?** Satu kontrol per ancaman yang penting.
4. **Apakah sudah cukup?** Tulis test untuk kontrol itu, dan periksa ulang saat fitur berubah.

Hasilnya cukup satu halaman di folder `docs/` proyek. Di interview, ini menunjukkan kamu memikirkan
keamanan sebelum ada insiden.

## 2. Token yang benar

### JWT: tiga jebakan

```js
// header {"alg":"none"} + payload {"role":"admin"} + tanpa tanda tangan
jwt.verify(tokenPalsu, process.env.JWT_SECRET);
// jsonwebtoken 9: Error "jwt signature is required"
```

1. **`alg: none`**: token tanpa tanda tangan. Library modern menolaknya (terbukti di percobaan).
   Tetap tentukan algoritma yang diterima: `jwt.verify(token, secret, { algorithms: ["HS256"] })`.
2. **Rahasia lemah**: token HS256 bisa ditebak rahasianya **secara offline**. Dalam percobaan, token
   yang ditandatangani dengan rahasia `"rahasia"` ditemukan dari daftar 5 kata dalam sekejap. Siapa
   pun yang mengetahui rahasianya bisa membuat token admin. Pakai rahasia acak minimal 32 byte
   (`crypto.randomBytes(32).toString("hex")`).
3. **Tidak bisa dicabut**: JWT berlaku sampai kedaluwarsa. Pakai masa berlaku pendek dan refresh
   token yang bisa dicabut ([Level 4](../../../../level-4-fullstack-integrasi/materi-teori/03-auth-fullstack/01-alur-login-fullstack/teori.md)).

### Token sekali pakai (reset password, verifikasi email)

```js
const token = crypto.randomBytes(32).toString("hex");              // dikirim lewat email
const hash = crypto.createHash("sha256").update(token).digest("hex"); // yang disimpan di database
```

- Acak dan panjang (di sini 64 karakter heksadesimal), bukan angka berurutan atau timestamp.
- Simpan **hash**-nya, sehingga database yang bocor tidak berisi token yang bisa langsung dipakai.
- Berlaku singkat (misalnya 30 menit), sekali pakai, dan dihapus setelah dipakai atau saat password
  diganti.
- Pesan yang sama untuk email terdaftar dan tidak terdaftar: "Kalau email terdaftar, tautan sudah
  dikirim."

## 3. SSRF: server disuruh mengambil alamat internal

Fitur seperti "impor sampul buku dari URL" atau "pratinjau tautan" membuat **server** mengambil URL
dari pengguna. Penyerang bisa memberi alamat yang hanya bisa dijangkau dari dalam server:

- `http://169.254.169.254/...`: layanan metadata cloud, yang bisa berisi kredensial server.
- `http://localhost:5432`, `http://10.0.0.5/admin`: database dan panel internal.
- `file:///etc/passwd`: file di server.

Pertahanan dasar: izinkan hanya `http`/`https`, resolusikan nama domain, lalu tolak alamat privat.
Hasil percobaan dengan fungsi pemeriksa:

| Alamat | Hasil |
|---|---|
| `http://169.254.169.254/latest/meta-data/` | ditolak (internal) |
| `http://localhost:5432` | ditolak (`127.0.0.1`) |
| `file:///etc/passwd` | ditolak (skema) |
| `http://[::1]/` | ditolak (internal) |
| `http://10.0.0.5/admin` | ditolak (internal) |
| `https://8.8.8.8/` | boleh |

Pemeriksaan ini belum lengkap. Penyerang bisa memakai **redirect** dari situs publik ke alamat
internal, atau domain yang jawaban DNS-nya berubah setelah diperiksa. Karena itu: matikan redirect
otomatis (`fetch(url, { redirect: "manual" })`) atau periksa ulang setiap lompatan, pasang timeout dan
batas ukuran, dan kalau bisa, pakai **daftar putih domain** atau jalankan pengambilan dari jaringan
yang memang tidak bisa menjangkau layanan internal.

## 4. Upload file

- Batasi ukuran di server (dan di reverse proxy).
- Periksa jenis file dari isinya, bukan hanya dari ekstensi atau `Content-Type` yang dikirim klien.
- Beri nama baru buatan server (UUID), jangan memakai nama dari pengguna (bisa berisi `../`).
- Simpan di object storage atau folder yang tidak bisa dijalankan sebagai kode, dan sajikan dengan
  `Content-Type` yang benar serta `Content-Disposition: attachment` untuk file yang tidak perlu dibuka
  di browser.
- Gambar bisa diproses ulang (resize) di server, sekaligus membuang metadata seperti lokasi GPS.

## 5. Rantai pasok dan rahasia

### Library

Setiap `npm install` atau `composer require` memasukkan kode orang lain, beserta dependency-nya,
ke aplikasimu.

- Commit **lock file** (`package-lock.json`, `composer.lock`) dan pakai `npm ci` di CI.
- Periksa nama paket sebelum memasang. Paket palsu dengan nama mirip (*typosquatting*) memang ada.
- Jalankan `npm audit` / `composer audit` secara berkala, dan aktifkan pemberitahuan dependency
  (misalnya Dependabot di GitHub).
- Kurangi dependency. Fungsi kecil yang bisa ditulis sendiri dalam 10 baris tidak perlu library.

### Rahasia

- Rahasia di secret manager atau variabel lingkungan platform, bukan di kode, image Docker, atau log.
- Hak seminimal mungkin: kunci yang hanya bisa membaca untuk layanan yang hanya perlu membaca.
- **Rotasi**: punya cara mengganti rahasia tanpa downtime, dan lakukan segera saat ada kebocoran.
- Pasang pemindai rahasia di repo (misalnya secret scanning GitHub) untuk menangkap commit yang
  berisi kunci.

## 6. Mencatat dan menanggapi

Kejadian keamanan harus tercatat (lihat topik observability): login gagal berulang, akses yang
ditolak (403), perubahan hak, reset password, dan perubahan data penting oleh admin. Catat **siapa**,
**apa**, **kapan**, dan **dari mana**, tanpa password atau token. Pasang alert untuk pola mencurigakan,
misalnya ratusan login gagal dari satu alamat dalam beberapa menit.

## Kesalahan umum

- Memikirkan keamanan hanya setelah fitur selesai.
- `JWT_SECRET` pendek atau mudah ditebak.
- Token reset berupa angka berurutan, tidak kedaluwarsa, atau disimpan apa adanya.
- Server mengambil URL dari pengguna tanpa pemeriksaan.
- Menyimpan file unggahan dengan nama dari pengguna di folder publik.
- Memasang library tanpa memeriksa, tanpa lock file, tanpa audit.
- Tidak tahu cara mengganti rahasia saat bocor.

## Ringkasan

- Threat modeling: apa yang dibangun, apa yang bisa salah (STRIDE), apa kontrolnya, sudah cukupkah.
- JWT: tentukan algoritma, rahasia acak panjang, masa berlaku pendek. Token sekali pakai: acak,
  di-hash, singkat, sekali pakai.
- SSRF: batasi skema, tolak alamat internal, waspadai redirect, lebih baik daftar putih.
- Upload: batas ukuran, cek isi, nama baru, lokasi aman.
- Rantai pasok: lock file, audit, sedikit dependency. Rahasia: tempat aman, hak minimal, bisa dirotasi.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktik: buat threat model satu halaman untuk proyek portofoliomu, dan coba celahnya di
  [modul keamanan web](../../../../modul-keamanan-web/README.md).
- Referensi lengkap: [README.md](../README.md).
- Kembali ke [daftar teori Level 5](../../00-mulai-di-sini.md).
