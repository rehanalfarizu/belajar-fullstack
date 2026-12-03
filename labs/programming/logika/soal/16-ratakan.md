# SOAL 16 — Ratakan Array Bersarang

**Tahap:** 4. Rekursi, pencarian, pengurutan • **Estimasi:** 20-30 menit

## Tujuan

- Memakai rekursi pada struktur data bersarang
- Memeriksa tipe data dengan `Array.isArray`

## Masalah

Kembalikan array satu tingkat dari array yang bersarang sedalam apa pun.

Fungsi yang harus kamu ekspor:

```js
export function ratakan(bersarang) { ... }
```

## Contoh

```js
ratakan([1, [2, [3, [4]], 5]])  // → [1, 2, 3, 4, 5]
```

## Kasus tepi yang wajib ditangani

- Array kosong di dalam diabaikan: `[1, [], [2]]` → `[1, 2]`
- Bukan array → lempar `TypeError`

## Aturan khusus

- Dilarang `.flat()` dan `.flatMap()`.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 16`. File kerangka disalin ke `progress/workspace/logika/16-ratakan.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 16`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Untuk tiap elemen: kalau array, ratakan dulu (rekursi), lalu gabungkan hasilnya. Kalau bukan, masukkan langsung.

</details>

<details><summary>Petunjuk 2</summary>

Struktur seperti ini (bersarang tak tentu) muncul di menu bertingkat, komentar berbalas, dan folder.

</details>

## Setelah lulus

Tambahkan parameter `kedalaman` opsional (seperti `.flat(depth)`), lalu uji sendiri.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
