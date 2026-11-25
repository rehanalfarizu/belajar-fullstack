# Kunci Jawaban: Keamanan Lanjutan

Penolakan token `alg: none`, penebakan rahasia JWT yang lemah, pembuatan token reset, dan fungsi
pemeriksa SSRF dicoba dengan Node 22 dan jsonwebtoken 9.

---

## Soal 1

Contoh:

| Huruf | Ancaman | Kontrol |
|---|---|---|
| S | Akun petugas yang dicuri dipakai untuk ekspor | MFA untuk petugas, sesi singkat untuk aksi sensitif |
| T | Parameter ekspor diubah untuk mengambil data di luar hak | Filter ditentukan server berdasarkan hak pengguna |
| R | Petugas menyangkal pernah mengekspor | Catat siapa, kapan, filter apa, berapa baris |
| I | File CSV tersebar, atau berisi kolom yang tidak perlu | Hanya kolom yang dibutuhkan, tautan unduhan sekali pakai dan kedaluwarsa |
| D | Ekspor besar berulang membebani server | Batasi frekuensi, kerjakan lewat queue |
| E | Anggota biasa memanggil endpoint ekspor | Policy/role diperiksa di server |

Tambahan: CSV injection. Nilai yang diawali `=`, `+`, `-`, atau `@` bisa dijalankan sebagai rumus
saat dibuka di spreadsheet, jadi beri awalan tanda kutip satu untuk nilai seperti itu.

## Soal 2

1. **Rahasia lemah dan tertulis di kode** (`"perpus123"`). Token HS256 bisa ditebak rahasianya
   secara offline dari daftar kata; dalam percobaan, rahasia `"rahasia"` ditemukan seketika. Rahasia
   di kode juga ikut tersimpan di Git. Perbaikan: rahasia acak minimal 32 byte dari variabel
   lingkungan, dan ganti rahasia yang lama.
2. **Tanpa masa berlaku** (`expiresIn`). Token yang bocor berlaku selamanya. Perbaikan:
   `{ expiresIn: "15m" }` plus refresh token yang bisa dicabut.

Tambahan: tentukan algoritma saat verifikasi, `{ algorithms: ["HS256"] }`.

## Soal 3

1. **Mudah ditebak**: `Date.now()` hanya angka waktu, penyerang bisa mencoba waktu di sekitar saat
   permintaan reset. Pakai `crypto.randomBytes(32).toString("hex")`.
2. **Disimpan apa adanya**: kalau database bocor, token bisa langsung dipakai. Simpan hash SHA-256-nya.
3. **Tanpa batas waktu dan tidak sekali pakai**: token lama tetap berlaku. Simpan waktu kedaluwarsa
   (misalnya 30 menit), hapus setelah dipakai atau saat password diganti.

## Soal 4

a. Contoh:
   - `http://169.254.169.254/latest/meta-data/`: membaca metadata cloud, yang bisa berisi kredensial.
   - `http://localhost:6379` atau `http://localhost:5432`: menyentuh Redis atau database internal.
   - `http://10.0.0.5/admin`: panel admin yang hanya terbuka untuk jaringan internal.
   - `file:///etc/passwd`: membaca file di server (kalau library mendukung skema `file`).
b. Situs publik yang lolos pemeriksaan bisa **me-redirect** ke alamat internal. Domain milik penyerang
   juga bisa menjawab DNS dengan IP publik saat diperiksa, lalu IP internal saat diambil (DNS
   rebinding).
c. Daftar putih domain sumber gambar, matikan redirect otomatis atau periksa setiap lompatan, sambung
   ke IP yang sudah diperiksa, timeout dan batas ukuran, periksa bahwa hasilnya benar gambar, dan
   jalankan pengambilan dari jaringan yang tidak bisa menjangkau layanan internal.

## Soal 5

1. **Nama dari pengguna**: bisa berisi `../` untuk menulis di luar folder, atau menimpa file milik
   orang lain dengan nama yang sama.
2. **Folder publik tanpa pemeriksaan jenis**: file `.html` atau `.svg` berisi script bisa dibuka dari
   domainmu (XSS), dan di server yang salah konfigurasi, `.php` bisa dijalankan.
3. **Tidak ada batas ukuran atau pemeriksaan isi**: file raksasa memenuhi disk, dan file berbahaya
   dengan ekstensi `.jpg` bisa lolos.

Perbaikan: nama UUID buatan server, batas ukuran, periksa isi file, proses ulang gambar, simpan di
object storage atau folder yang tidak dijalankan sebagai kode.

## Soal 6

`expres-validator` bukan `express-validator`. Bisa jadi paket palsu (typosquatting) yang mencuri
variabel lingkungan saat dipasang. Periksa: ejaan nama yang persis, halaman npm dan repository
resminya, jumlah unduhan dan pemeliharanya, tanggal rilis terakhir, dan apakah ada script `install`
yang mencurigakan. Pasang lewat nama yang disebut dokumentasi resmi, dan commit lock file-nya.

## Soal 7

1. **Hentikan sumbernya**: hapus baris log itu dan deploy segera.
2. **Batasi kebocoran**: hapus log lama yang berisi password di semua tempat penyimpanan log (dan
   salinannya), dan periksa siapa yang punya akses ke log itu.
3. **Lindungi pengguna**: anggap password itu bocor. Paksa reset password untuk pengguna yang
   terdampak, beri tahu mereka (karena orang sering memakai password yang sama di tempat lain), dan
   akhiri sesi aktif.
4. **Cegah terulang**: daftar field yang dilarang di log (password, token, cookie), test atau aturan
   lint untuk logger, dan tulis postmortem.
