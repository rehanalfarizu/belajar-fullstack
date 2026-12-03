# SOAL 07 — Nilai Terbesar Kedua

**Tahap:** 2. String dan array • **Estimasi:** 20-25 menit

## Tujuan

- Menelusuri array sekali sambil melacak dua nilai
- Menangani duplikat dan array pendek

## Masalah

Kembalikan nilai **unik** terbesar kedua dalam array angka.

Fungsi yang harus kamu ekspor:

```js
export function terbesarKedua(angka) { ... }
```

## Contoh

```js
terbesarKedua([3, 9, 5, 9])  // → 5
terbesarKedua([-2, -8, -1])  // → -2
```

## Kasus tepi yang wajib ditangani

- Kurang dari dua nilai unik (misalnya `[4, 4]` atau `[7]`) → `null`
- Bukan array → lempar `TypeError`

## Aturan khusus

- Dilarang memakai `.sort()`. Telusuri array **sekali** saja.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 07`. File kerangka disalin ke `progress/workspace/logika/07-terbesar-kedua.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 07`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Lacak dua variabel: `pertama` dan `kedua`. Nilai awalnya apa? (Petunjuk: `-Infinity`.)

</details>

<details><summary>Petunjuk 2</summary>

Saat menemukan angka lebih besar dari `pertama`, apa yang terjadi pada `kedua`?

</details>

<details><summary>Petunjuk 3</summary>

Duplikat dari nilai terbesar tidak boleh menjadi `kedua`. Kondisi apa yang mencegahnya?

</details>

## Setelah lulus

Kenapa satu kali telusur (O(n)) lebih baik daripada mengurutkan (O(n log n)) untuk soal ini?

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
