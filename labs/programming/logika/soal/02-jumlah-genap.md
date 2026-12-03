# SOAL 02 — Jumlah Bilangan Genap

**Tahap:** 1. Kondisi dan perulangan • **Estimasi:** 15-20 menit

## Tujuan

- Memakai perulangan dengan akumulator
- Berpikir tentang nilai awal dan batas perulangan

## Masalah

Kembalikan jumlah semua bilangan genap dari 1 sampai `n` (termasuk `n`).

Fungsi yang harus kamu ekspor:

```js
export function jumlahGenap(n) { ... }
```

## Contoh

```js
jumlahGenap(10)  // → 30 // 2+4+6+8+10
jumlahGenap(1)  // → 0
jumlahGenap(7)  // → 12
```

## Kasus tepi yang wajib ditangani

- `n` = 0 atau negatif → 0
- `n` bukan bilangan bulat → lempar `TypeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 02`. File kerangka disalin ke `progress/workspace/logika/02-jumlah-genap.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 02`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Akumulator dimulai dari berapa? Apa yang terjadi kalau lupa diisi?

</details>

<details><summary>Petunjuk 2</summary>

Bisa mulai perulangan dari 2 dan melompat 2 sekaligus. Bandingkan dengan mengecek `i % 2` setiap angka.

</details>

<details><summary>Petunjuk 3</summary>

Tantangan: ada rumus tanpa perulangan sama sekali. Coba cari polanya sendiri setelah versi perulangan jalan.

</details>

## Setelah lulus

Kalau `n` = 1 miliar, versi perulangan lambat. Versi rumus tetap instan. Ini contoh pertama *kompleksitas waktu*: O(n) lawan O(1).

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
