# Modul keamanan dan arsitektur software

**ID `keamanan-arsitektur`** · 13 bab · Node.js 22.18 atau lebih baru, tanpa memasang paket

Modul ini mengajarkan cara merancang aplikasi yang rapi dan aman. Contohnya satu sistem
yang sama dari awal sampai akhir: pemantau suhu yang menerima data dari ESP32.

```text
 ESP32 ─────► penerima data ─────► layanan ─────► database
 bab 12       bab 03, 11           bab 02, 08     bab 04, 06
                                      ▲
 browser ───► antarmuka HTTP ─────────┘
 bab 05, 07   bab 05, 09, 10
```

## Mulai

Jalankan dari folder utama repo. Perintah ini membuat berkas kerja dan tidak menimpa
pekerjaanmu yang sudah ada.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs siapkan
```

Periksa satu bab dengan nomornya:

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 01
```

## Urutan dan waktu mulainya

Modul ini **tidak dikerjakan sekaligus**. Kerjakan setiap bab setelah syaratnya
terpenuhi, di sela pelajaran utama. Siapkan sekitar 2 jam per bab dan 6 sampai 8 jam
untuk proyek akhir. Angka itu perkiraan, jadi sesuaikan dengan kecepatanmu.

| Bab | Yang dipelajari | Bidang | Syarat |
|---|---|---|---|
| [01](01-ancaman/teori.md) | Aset, ancaman, dan risiko | Keduanya | `kondisi` |
| [02](02-lapisan/teori.md) | Memisahkan aturan, penyimpanan, dan antarmuka | Arsitektur | `koleksi` |
| [03](03-validasi/teori.md) | Memeriksa data di pintu masuk | Keamanan | `koleksi` |
| [08](08-otorisasi/teori.md) | Hak akses dan kepemilikan data | Keamanan | `koleksi` |
| [09](09-konfigurasi-log/teori.md) | Rahasia, log, dan pesan galat | Keduanya | `koleksi` |
| [06](06-sandi/teori.md) | Menyimpan kata sandi | Keamanan | `asinkron` |
| [10](10-kegagalan/teori.md) | Batas waktu dan percobaan ulang | Arsitektur | `asinkron` |
| [11](11-antrean/teori.md) | Antrean, pesan ganda, dan perhitungan beban | Arsitektur | `asinkron` |
| [05](05-xss-csrf/teori.md) | XSS dan CSRF | Keamanan | `dom`, `node-http` |
| [07](07-sesi/teori.md) | Sesi, cookie, dan pembatas login | Keamanan | `node-http` |
| [04](04-injeksi/teori.md) | Injeksi SQL | Keamanan | `postgresql` |
| [12](12-perangkat/teori.md) | Pesan perangkat IoT yang aman | Keduanya | bab 06 dan 07 |
| [13](13-proyek-audit/teori.md) | Proyek akhir: audit dan perbaikan | Keduanya | bab 01 sampai 09 |

Kalau mengikuti [jalur utama](../../../00-MULAI-DI-SINI/README.md), cukup ikuti nomor
langkah di sana. Bab modul ini sudah disisipkan di tempat yang tepat.

Tabel ini mengikuti urutan pengerjaan. Karena itu nomornya melompat. Arti setiap syarat
ada di [kurikulum](../../../CURRICULUM.md).

## Isi setiap bab

| Berkas | Kegunaan |
|---|---|
| `teori.md` | Masalah, gambar, contoh dengan hasilnya, percobaan, dan cek paham |
| `contoh.mjs` | Contoh dari teori yang bisa langsung dijalankan |
| `latihan.md` | Aturan soal, petunjuk bertahap, dan praktik nyata |
| `latihan.mjs` | Kode awal. Salinannya ada di folder kerjamu |
| `acuan.mjs` | Jawaban pembanding. Buka setelah selesai |

Di setiap bab: **baca → coba utak-atik → cek paham → latihan → praktik nyata**.

## Hubungan dengan OWASP Top 10 tahun 2025

[OWASP Top 10](https://owasp.org/Top10/2025/) adalah daftar risiko utama aplikasi web.

| Kode | Risiko | Bab |
|---|---|---|
| A01 | *Broken Access Control*: hak akses tidak dijaga | 05, 08 |
| A02 | *Security Misconfiguration*: pengaturan tidak aman | 09 |
| A03 | *Software Supply Chain Failures*: masalah pada paket luar | 09 |
| A04 | *Cryptographic Failures*: perlindungan data rahasia lemah | 06, 12 |
| A05 | *Injection*: data dibaca sebagai perintah | 04, 05 |
| A06 | *Insecure Design*: rancangan melupakan keamanan | 01, 02 |
| A07 | *Authentication Failures*: proses masuk lemah | 06, 07 |
| A08 | *Software or Data Integrity Failures*: keutuhan tidak diperiksa | 12 |
| A09 | *Security Logging and Alerting Failures*: kejadian tidak tercatat | 09 |
| A10 | *Mishandling of Exceptional Conditions*: keadaan gagal tidak ditangani | 09, 10 |

## Aturan pemakaian

- Coba serangan hanya pada aplikasi latihan di laptopmu.
- Aplikasi bab 13 sengaja rentan. Jangan memasangnya di internet.
- Jangan memakai kata sandi atau data asli di latihan.

## Latihan tambahan

- [Modul keamanan web](../web/README.md) berisi praktikum dengan Express.
- [Desain sistem](../../systems/desain-sistem/README.md) melanjutkan bab 11.
- [Audit web](../../../projects/security/audit-web/README.md) memakai proyekmu sendiri.
