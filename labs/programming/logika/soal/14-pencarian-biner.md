# SOAL 14 — Pencarian Biner

**Tahap:** 4. Rekursi, pencarian, pengurutan • **Estimasi:** 25-30 menit

## Tujuan

- Membagi ruang pencarian menjadi dua setiap langkah
- Menghindari kesalahan batas (off-by-one)

## Masalah

Cari `dicari` di array angka yang **sudah terurut naik**. Kembalikan indeksnya, atau `-1` jika tidak ada.

Fungsi yang harus kamu ekspor:

```js
export function pencarianBiner(terurut, dicari) { ... }
```

## Contoh

```js
pencarianBiner([1, 3, 5, 7, 9], 7)  // → 3
pencarianBiner([1, 3, 5], 4)  // → -1
```

## Kasus tepi yang wajib ditangani

- Array kosong → `-1`
- Bukan array → lempar `TypeError`

## Aturan khusus

- Dilarang `indexOf`, `includes`, `find`. Harus membagi dua, bukan menelusuri satu per satu.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 14`. File kerangka disalin ke `progress/workspace/logika/14-pencarian-biner.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 14`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Lacak `kiri` dan `kanan`. Selama `kiri <= kanan`, ambil `tengah`.

</details>

<details><summary>Petunjuk 2</summary>

Kalau nilai tengah lebih kecil dari yang dicari, setengah bagian mana yang dibuang?

</details>

<details><summary>Petunjuk 3</summary>

Bug paling umum: perulangan tak berhenti. Kenapa harus `tengah + 1` / `tengah - 1`, bukan `tengah`?

</details>

## Setelah lulus

Untuk 1 juta data, berapa langkah maksimal pencarian biner? Hitung sendiri, lalu bandingkan dengan pencarian satu per satu.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
