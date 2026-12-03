# SOAL 18 — Validasi Formulir Pendaftaran

**Tahap:** 5. Kasus dunia kerja • **Estimasi:** 30-40 menit

## Tujuan

- Mengumpulkan semua kesalahan, bukan berhenti di yang pertama
- Validasi sisi server yang tidak percaya input

## Masalah

Periksa objek `data` dan kembalikan array pesan kesalahan (kosong jika valid). Aturan: `nama` string 3-50 karakter setelah `trim`; `email` mengandung tepat satu `@` dengan teks di kedua sisi dan titik di bagian domain; `umur` bilangan bulat 17-60; `password` minimal 8 karakter, berisi huruf dan angka.

Fungsi yang harus kamu ekspor:

```js
export function validasiPendaftaran(data) { ... }
```

## Contoh

```js
validasiPendaftaran({ nama: 'Raihan', email: 'r@x.id', umur: 21, password: 'rahasia123' })  // → []
validasiPendaftaran({ nama: 'R', email: 'salah', umur: 15, password: 'pendek' })  // → ['nama', 'email', 'umur', 'password'] // satu pesan per kolom
```

## Kasus tepi yang wajib ditangani

- Kolom tidak ada sama sekali dianggap salah
- `data` bukan objek atau `null` → lempar `TypeError`
- Urutan pesan: nama, email, umur, password

## Aturan khusus

- Setiap pesan **harus diawali nama kolomnya**, misalnya `'nama: minimal 3 karakter'`. Isi pesannya bebas.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 18`. File kerangka disalin ke `progress/workspace/logika/18-validasi-pendaftaran.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 18`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Satu fungsi kecil per kolom yang mengembalikan pesan atau `null`. Lalu kumpulkan yang tidak `null`.

</details>

<details><summary>Petunjuk 2</summary>

Ingat aturan repo-mu: validasi di browser hanya untuk kenyamanan, server tetap wajib memeriksa. Ini versi servernya.

</details>

<details><summary>Petunjuk 3</summary>

Jangan menulis regex email yang rumit. Aturan di soal cukup.

</details>

## Setelah lulus

Saat masuk Laravel minggu 7, bandingkan dengan Form Request. Konsepnya sama, sintaksnya berbeda.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
