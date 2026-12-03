# SOAL 05 — Balik Urutan Kata

**Tahap:** 2. String dan array • **Estimasi:** 15-20 menit

## Tujuan

- Memecah string menjadi array dan menyusunnya kembali
- Membersihkan spasi berlebih

## Masalah

Kembalikan kalimat dengan urutan kata dibalik. Spasi di awal, akhir, dan spasi ganda di tengah dibersihkan menjadi satu spasi.

Fungsi yang harus kamu ekspor:

```js
export function balikKata(kalimat) { ... }
```

## Contoh

```js
balikKata('saya suka kopi')  // → 'kopi suka saya'
balikKata('  halo   dunia ')  // → 'dunia halo'
```

## Kasus tepi yang wajib ditangani

- String kosong atau hanya spasi → `''`
- Bukan string → lempar `TypeError`

## Aturan khusus

- Jangan memakai `.reverse()` di versi pertama. Setelah jalan, boleh bandingkan dengan `.reverse()`.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 05`. File kerangka disalin ke `progress/workspace/logika/05-balik-kata.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 05`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

`'a  b'.split(' ')` menghasilkan apa? Jalankan dan lihat. Ada elemen kosong?

</details>

<details><summary>Petunjuk 2</summary>

Bersihkan dulu dengan `trim()`, lalu pikirkan cara memecah yang tahan spasi ganda (cari tahu tentang regex `/\s+/`).

</details>

<details><summary>Petunjuk 3</summary>

Membalik tanpa `reverse`: ulangi dari indeks terakhir ke 0.

</details>

## Setelah lulus

Bagaimana dengan tanda baca, misalnya `'halo, dunia!'`? Tentukan sendiri aturannya dan tulis di catatan.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
