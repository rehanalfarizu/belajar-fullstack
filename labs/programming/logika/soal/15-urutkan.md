# SOAL 15 — Urutkan Tanpa sort

**Tahap:** 4. Rekursi, pencarian, pengurutan • **Estimasi:** 25-35 menit

## Tujuan

- Menulis algoritma pengurutan sederhana
- Tidak mengubah data asli

## Masalah

Kembalikan array baru berisi angka terurut naik. Array asli tidak boleh berubah. Pakai *bubble sort* atau *insertion sort*.

Fungsi yang harus kamu ekspor:

```js
export function urutkan(angka) { ... }
```

## Contoh

```js
urutkan([5, 2, 9, 1])  // → [1, 2, 5, 9]
```

## Kasus tepi yang wajib ditangani

- Array kosong → `[]`
- Angka negatif dan duplikat
- Bukan array → lempar `TypeError`

## Aturan khusus

- Dilarang `.sort()` dan `.toSorted()`.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 15`. File kerangka disalin ke `progress/workspace/logika/15-urutkan.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 15`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Salin dulu: `const hasil = [...angka]`.

</details>

<details><summary>Petunjuk 2</summary>

Bubble sort: bandingkan pasangan bersebelahan, tukar kalau salah urutan, ulangi sampai tidak ada penukaran.

</details>

<details><summary>Petunjuk 3</summary>

Telusuri `[3, 1, 2]` dengan tangan dan tulis isi array setiap langkah.

</details>

## Setelah lulus

Kenapa `[10, 9, 100].sort()` tanpa fungsi pembanding menghasilkan urutan aneh? Coba di Node, lalu jelaskan.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
