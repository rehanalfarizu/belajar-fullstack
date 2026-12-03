# SOAL 11 — Hapus Duplikat

**Tahap:** 3. Objek, Map, dan frekuensi • **Estimasi:** 15-20 menit

## Tujuan

- Memakai `Set` untuk melacak yang sudah dilihat
- Tidak mengubah array asli

## Masalah

Kembalikan array baru tanpa duplikat, mempertahankan urutan kemunculan pertama. Array asli tidak boleh berubah.

Fungsi yang harus kamu ekspor:

```js
export function hapusDuplikat(daftar) { ... }
```

## Contoh

```js
hapusDuplikat([3, 1, 3, 2, 1])  // → [3, 1, 2]
```

## Kasus tepi yang wajib ditangani

- Array kosong → `[]`
- Bukan array → lempar `TypeError`

## Aturan khusus

- Versi pertama: telusuri dengan `Set` bernama `sudahDilihat`. Setelah jalan, bandingkan dengan `[...new Set(daftar)]`.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 11`. File kerangka disalin ke `progress/workspace/logika/11-hapus-duplikat.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 11`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Kenapa `daftar.indexOf(x) === i` di dalam `filter` lambat untuk array besar? Hitung berapa kali ia menelusuri.

</details>

<details><summary>Petunjuk 2</summary>

Pastikan kamu membuat array baru, bukan mengubah `daftar`.

</details>

## Setelah lulus

Tes terakhir memakai 200.000 item. Kalau gagal karena lambat, itu pelajaran kompleksitas, bukan kesalahan logika.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
