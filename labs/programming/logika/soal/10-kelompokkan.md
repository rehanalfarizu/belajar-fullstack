# SOAL 10 — Kelompokkan Data

**Tahap:** 3. Objek, Map, dan frekuensi • **Estimasi:** 20-25 menit

## Tujuan

- Mengubah daftar datar menjadi kelompok
- Menangani data yang tidak lengkap

## Masalah

Kelompokkan array objek berdasarkan nilai properti `kunci`. Kembalikan objek dengan nilai kunci sebagai nama properti dan array item sebagai isinya, urutan item tetap seperti aslinya.

Fungsi yang harus kamu ekspor:

```js
export function kelompokkan(daftar, kunci) { ... }
```

## Contoh

```js
kelompokkan([{nama:'A',kota:'Jogja'},{nama:'B',kota:'Solo'},{nama:'C',kota:'Jogja'}], 'kota')  // → { Jogja: [{nama:'A',...},{nama:'C',...}], Solo: [{nama:'B',...}] }
```

## Kasus tepi yang wajib ditangani

- Item yang tidak punya properti `kunci` masuk kelompok `'tanpa-nilai'`
- Array kosong → `{}`
- `daftar` bukan array atau `kunci` bukan string → lempar `TypeError`

## Aturan khusus

- Jangan memakai `Object.groupBy`. Tulis sendiri dulu.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 10`. File kerangka disalin ke `progress/workspace/logika/10-kelompokkan.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 10`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Polanya mirip soal 09: siapkan wadah kosong untuk kelompok baru, lalu `push`.

</details>

<details><summary>Petunjuk 2</summary>

Bagaimana membedakan properti yang tidak ada dengan properti bernilai `0` atau `''`? Coba `kunci in item` dan `item[kunci] === undefined`.

</details>

## Setelah lulus

Di Laravel dan Vue kamu akan sering mengelompokkan data (misalnya produk per kategori). Ini fondasinya.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
