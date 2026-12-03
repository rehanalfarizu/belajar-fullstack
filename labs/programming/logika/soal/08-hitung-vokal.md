# SOAL 08 — Hitung Vokal

**Tahap:** 2. String dan array • **Estimasi:** 15 menit

## Tujuan

- Menelusuri karakter dalam string
- Memakai `Set` untuk pengecekan keanggotaan

## Masalah

Kembalikan jumlah huruf vokal (a, i, u, e, o) dalam `teks`, tidak peka huruf besar-kecil.

Fungsi yang harus kamu ekspor:

```js
export function hitungVokal(teks) { ... }
```

## Contoh

```js
hitungVokal('Belajar Pemrograman')  // → 7
hitungVokal('xyz')  // → 0
```

## Kasus tepi yang wajib ditangani

- String kosong → 0
- Bukan string → lempar `TypeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 08`. File kerangka disalin ke `progress/workspace/logika/08-hitung-vokal.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 08`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

`for (const huruf of teks)` menelusuri tiap karakter.

</details>

<details><summary>Petunjuk 2</summary>

Bandingkan `'aiueo'.includes(h)` dengan `new Set('aiueo').has(h)`. Mana yang lebih cepat untuk himpunan besar, dan kenapa?

</details>

## Setelah lulus

Ubah fungsinya agar mengembalikan objek per vokal, misalnya `{ a: 3, e: 2, ... }`. Ini jembatan ke soal 09.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
