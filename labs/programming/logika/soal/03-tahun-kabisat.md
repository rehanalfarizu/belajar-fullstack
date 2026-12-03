# SOAL 03 — Tahun Kabisat

**Tahap:** 1. Kondisi dan perulangan • **Estimasi:** 15 menit

## Tujuan

- Menerjemahkan aturan bertingkat menjadi kondisi
- Menguji kasus yang sering terlewat

## Masalah

Kembalikan `true` jika `tahun` adalah tahun kabisat. Aturannya: habis dibagi 4, kecuali habis dibagi 100, tetapi tetap kabisat jika habis dibagi 400.

Fungsi yang harus kamu ekspor:

```js
export function tahunKabisat(tahun) { ... }
```

## Contoh

```js
tahunKabisat(2024)  // → true
tahunKabisat(1900)  // → false
tahunKabisat(2000)  // → true
```

## Kasus tepi yang wajib ditangani

- Tahun bukan bilangan bulat positif → lempar `TypeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 03`. File kerangka disalin ke `progress/workspace/logika/03-tahun-kabisat.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 03`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Tulis tiga aturan itu sebagai kalimat Indonesia dulu, baru jadi kode.

</details>

<details><summary>Petunjuk 2</summary>

Coba dua bentuk: `if` bertingkat dan satu ekspresi `&&` / `||`. Mana yang lebih mudah dibaca temanmu?

</details>

## Setelah lulus

Tulis satu kalimat di catatanmu: kasus mana yang paling mungkin lolos kalau kamu tidak membuat tes?

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
