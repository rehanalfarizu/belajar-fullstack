# Panduan proyek · Audit pemantau suhu

**Boleh dimulai setelah** bab 01 sampai 09. Bagian C memakai bab 02.

## Bagian A: Audit tanpa mengubah kode

1. Salin [templat laporan](../templat/laporan-audit.md) ke folder kerjamu.
2. Baca `13-proyek-audit.mjs` dari atas ke bawah. Tandai setiap batas kepercayaan.
3. Cari **paling sedikit delapan** celah. Ada sebelas yang diperiksa uji.
4. Tulis cara membuktikan setiap celah, lalu beri skor dengan cara bab 01.

Jalankan aplikasinya dengan
`node progress/workspace/praktik/keamanan-arsitektur/13-proyek-audit.mjs`, atau ubah
[contoh pembuktian](contoh.mjs) untuk mencoba alamat lain.

**Jangan membuka bagian B dulu.** Menemukan sendiri adalah latihan utamanya.

## Bagian B: Perbaiki satu per satu

<details>
<summary>Daftar sebelas celah yang diperiksa</summary>

| Kode | Celah | Yang diharapkan | Bab |
|---|---|---|---|
| T1 | Injeksi SQL di pencarian | Masukan aneh menghasilkan daftar kosong | 04 |
| T2 | Catatan ditampilkan mentah | `<script>` tampil sebagai teks | 05 |
| T3 | Kata sandi tersimpan apa adanya | Kolom `password` berisi hash | 06 |
| T4 | Nomor sesi berurutan | Token acak, minimal 32 karakter | 07 |
| T5 | Cookie tanpa pengaman | `HttpOnly` dan `SameSite` | 07 |
| T6 | Percobaan masuk tanpa batas | Setelah 5 kegagalan, 429 untuk akun itu | 07 |
| T7 | Perangkat orang lain terbuka | 404 | 08 |
| T8 | Daftar pengguna terbuka untuk semua | 403, dan admin hanya menerima `id`, `name`, `role` | 08 |
| T9 | Galat membocorkan detail | Status 500 dengan pesan umum | 09 |
| T10 | Data tidak diperiksa | 400 untuk data salah, 413 di atas 10.000 byte | 03 |
| T11 | Perubahan dari situs lain | 403 kalau `Origin` tidak sama persis | 05 |

</details>

Perbaiki satu celah, jalankan uji, lalu catat. Uji berawalan **Fungsi** harus selalu
lulus. Perbaikan yang merusak fitur belum selesai.

<details>
<summary>Petunjuk 1: urutan yang disarankan</summary>

Mulai dari T1, T2, T7, dan T8 karena perubahannya kecil. Lanjutkan ke T9, T10, dan T11.
Kerjakan T3 sampai T6 terakhir karena semuanya mengubah alur masuk.

</details>

<details>
<summary>Petunjuk 2: memakai kode bab sebelumnya</summary>

Salin fungsi yang sudah lulus dari bab 03 sampai 09. Untuk T3, `scryptSync` lebih mudah
dipakai saat mengisi data awal. Pencarian pengguna tidak bisa lagi memakai
`password = ?`, jadi ambil pengguna menurut nama lalu periksa kata sandinya.

</details>

<details>
<summary>Petunjuk 3: galat yang disengaja</summary>

Buat kelas galat dengan `status`. Di bagian paling luar, tampilkan pesannya hanya untuk
kelas itu. Galat lain dijawab 500.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/13-proyek-audit.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 13
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.
Di awal, 3 uji **Fungsi** lulus dan 11 uji celah gagal. Memang begitu seharusnya.

## Bagian C: Rapikan arsitekturnya

Setelah semua uji lulus, pindahkan kode ke tiga lapisan dari bab 02: penyimpanan,
layanan, dan antarmuka HTTP. Uji yang sama harus tetap lulus.

Tulis satu ADR yang menjawab: **di mana pemeriksaan hak akses diletakkan, dan mengapa?**

## Bagian D: Laporan

Lengkapi laporan audit. **Selesai kalau:**

- [ ] Uji menampilkan `fail 0`.
- [ ] Setiap celah punya bukti sebelum dan sesudah.
- [ ] SQL hanya ada di lapisan penyimpanan.
- [ ] Satu risiko yang **belum** kamu tangani tertulis dengan jujur.
- [ ] Kamu bisa menjelaskan tiga perbaikan tanpa melihat catatan.

Laporan dan kode hasil perbaikan ini bisa menjadi bahan portofolio magang. Tulis bahwa
aplikasinya adalah aplikasi latihan.

[Jawaban acuan](acuan.mjs) dibuka setelah kamu selesai, untuk dibandingkan.
