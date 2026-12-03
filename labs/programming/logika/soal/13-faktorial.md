# SOAL 13 — Faktorial Rekursif

**Tahap:** 4. Rekursi, pencarian, pengurutan • **Estimasi:** 15-20 menit

## Tujuan

- Menulis fungsi rekursif dengan kasus dasar yang jelas
- Memahami batas tipe angka

## Masalah

Kembalikan `n!` (n faktorial) dengan rekursi. `0! = 1`. Hasil berupa `BigInt` agar tidak kehilangan ketelitian untuk angka besar.

Fungsi yang harus kamu ekspor:

```js
export function faktorial(n) { ... }
```

## Contoh

```js
faktorial(5)  // → 120n
faktorial(0)  // → 1n
```

## Kasus tepi yang wajib ditangani

- `n` negatif atau bukan bilangan bulat → lempar `RangeError`
- `n` lebih dari 1000 → lempar `RangeError` (melindungi tumpukan panggilan)

## Aturan khusus

- Harus rekursif: fungsi memanggil dirinya sendiri.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 13`. File kerangka disalin ke `progress/workspace/logika/13-faktorial.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 13`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Setiap rekursi butuh dua bagian: **kasus dasar** (kapan berhenti) dan **langkah** (memanggil diri dengan masalah lebih kecil).

</details>

<details><summary>Petunjuk 2</summary>

Telusuri `faktorial(3)` di kertas: gambar tumpukan panggilannya.

</details>

<details><summary>Petunjuk 3</summary>

Kenapa `BigInt`? Coba hitung `170 * 169 * ...` dengan `Number` biasa dan lihat apa yang terjadi di `171!`.

</details>

## Setelah lulus

Tulis juga versi perulangan. Kapan rekursi lebih jelas dibaca, dan kapan berbahaya?

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
