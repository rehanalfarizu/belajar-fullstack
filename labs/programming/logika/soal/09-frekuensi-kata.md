# SOAL 09 — Frekuensi Kata

**Tahap:** 3. Objek, Map, dan frekuensi • **Estimasi:** 20-25 menit

## Tujuan

- Menghitung kemunculan dengan objek atau `Map`
- Menormalkan kata sebelum dihitung

## Masalah

Kembalikan objek berisi jumlah kemunculan tiap kata. Kata dibandingkan dalam huruf kecil, dan tanda baca di sekitar kata dibuang. Kata = rangkaian huruf atau angka.

Fungsi yang harus kamu ekspor:

```js
export function frekuensiKata(teks) { ... }
```

## Contoh

```js
frekuensiKata('Kopi, kopi, dan teh.')  // → { kopi: 2, dan: 1, teh: 1 }
```

## Kasus tepi yang wajib ditangani

- Teks kosong → `{}`
- Bukan string → lempar `TypeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 09`. File kerangka disalin ke `progress/workspace/logika/09-frekuensi-kata.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 09`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Pola menghitung: `hitung[kata] = (hitung[kata] ?? 0) + 1`. Jelaskan dengan kata sendiri kenapa `?? 0` diperlukan.

</details>

<details><summary>Petunjuk 2</summary>

Ambil kata dengan regex, misalnya `teks.toLowerCase().match(/[a-z0-9]+/g)`. Apa hasilnya kalau tidak ada kata sama sekali?

</details>

## Setelah lulus

Lanjutkan: kembalikan 3 kata paling sering. Ini soal yang sering muncul di wawancara dan di analisis log.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
