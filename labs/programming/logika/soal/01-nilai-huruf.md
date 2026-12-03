# SOAL 01 — Nilai Huruf

**Tahap:** 1. Kondisi dan perulangan • **Estimasi:** 15-20 menit

## Tujuan

- Menulis kondisi bertingkat dengan urutan yang benar
- Menolak input yang tidak valid dengan error yang jelas

## Masalah

Ubah skor angka 0 sampai 100 menjadi nilai huruf: 85 ke atas `A`, 70-84 `B`, 55-69 `C`, 40-54 `D`, di bawah 40 `E`.

Fungsi yang harus kamu ekspor:

```js
export function nilaiHuruf(skor) { ... }
```

## Contoh

```js
nilaiHuruf(92)  // → 'A'
nilaiHuruf(70)  // → 'B'
nilaiHuruf(39.5)  // → 'E'
```

## Kasus tepi yang wajib ditangani

- Batas tepat: 85, 70, 55, 40
- Skor di luar 0-100 → lempar `RangeError`
- Bukan angka (string, `NaN`, `null`) → lempar `TypeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 01`. File kerangka disalin ke `progress/workspace/logika/01-nilai-huruf.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 01`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Urutkan pengecekan dari batas tertinggi ke terendah. Kenapa urutannya penting?

</details>

<details><summary>Petunjuk 2</summary>

Validasi dulu di awal fungsi, baru hitung. Pola ini disebut *guard clause*.

</details>

<details><summary>Petunjuk 3</summary>

`Number.isFinite(x)` sekaligus menolak `NaN`, `Infinity`, dan non-angka.

</details>

## Setelah lulus

Bagaimana kalau aturan batasnya sering berubah? Simpan batas dalam array `[[85,'A'],[70,'B'],...]` lalu ulangi. Apa untungnya?

## DAFTAR PERIKSA

- [x] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [x] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [x] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [x] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
