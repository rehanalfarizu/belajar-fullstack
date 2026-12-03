# SOAL 04 — Pola Segitiga

**Tahap:** 1. Kondisi dan perulangan • **Estimasi:** 20-25 menit

## Tujuan

- Memakai perulangan bersarang atau `repeat`
- Membangun string baris demi baris

## Masalah

Kembalikan string segitiga siku-siku setinggi `n` dari tanda `*`, tiap baris dipisah `\n`, tanpa `\n` di akhir.

Fungsi yang harus kamu ekspor:

```js
export function polaSegitiga(n) { ... }
```

## Contoh

```js
polaSegitiga(3)  // → '*\n**\n***'
polaSegitiga(1)  // → '*'
```

## Kasus tepi yang wajib ditangani

- `n` = 0 → string kosong `''`
- `n` negatif atau bukan bilangan bulat → lempar `RangeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 04`. File kerangka disalin ke `progress/workspace/logika/04-pola-segitiga.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 04`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Gambar dulu di kertas: baris ke-`i` punya berapa bintang?

</details>

<details><summary>Petunjuk 2</summary>

Kumpulkan baris dalam array, lalu gabungkan dengan `join('\n')`. Bandingkan dengan menyambung string langsung.

</details>

<details><summary>Petunjuk 3</summary>

Versi kedua: segitiga rata kanan (`'  *\n **\n***'`). Apa yang berubah di rumusnya?

</details>

## Setelah lulus

Buat juga versi piramida tengah untuk latihan tambahan, tanpa tes.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
