# SOAL 19 — Paginasi

**Tahap:** 5. Kasus dunia kerja • **Estimasi:** 25-30 menit

## Tujuan

- Menghitung potongan data dengan indeks
- Menangani halaman di luar jangkauan dengan aman

## Masalah

Kembalikan `{ data, halaman, perHalaman, total, totalHalaman }`. `halaman` dimulai dari 1. Halaman lebih dari `totalHalaman` mengembalikan `data: []`.

Fungsi yang harus kamu ekspor:

```js
export function paginasi(item, halaman, perHalaman) { ... }
```

## Contoh

```js
paginasi(['a','b','c','d','e'], 2, 2)  // → { data: ['c','d'], halaman: 2, perHalaman: 2, total: 5, totalHalaman: 3 }
```

## Kasus tepi yang wajib ditangani

- Item kosong → `totalHalaman: 0`, `data: []`
- `halaman` atau `perHalaman` kurang dari 1 atau bukan bilangan bulat → lempar `RangeError`
- `perHalaman` lebih dari 100 → lempar `RangeError` (melindungi server)

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 19`. File kerangka disalin ke `progress/workspace/logika/19-paginasi.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 19`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Indeks awal halaman ke-`h` = ? Tulis untuk h = 1, 2, 3 lalu cari polanya.

</details>

<details><summary>Petunjuk 2</summary>

`Math.ceil` atau `Math.floor` untuk total halaman? Uji dengan 5 item, 2 per halaman.

</details>

<details><summary>Petunjuk 3</summary>

Batas `perHalaman` adalah praktik keamanan nyata: tanpa batas, orang bisa meminta sejuta baris sekaligus.

</details>

## Setelah lulus

Di minggu 8 (REST API Laravel), kamu akan membuat endpoint dengan `?page=` dan `?per_page=`. Logikanya persis ini.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
