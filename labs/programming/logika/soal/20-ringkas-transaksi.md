# SOAL 20 — Ringkas Transaksi

**Tahap:** 5. Kasus dunia kerja • **Estimasi:** 30-40 menit

## Tujuan

- Menggabungkan pengelompokan, penjumlahan, dan pengurutan
- Menangani uang dengan bilangan bulat

## Masalah

Setiap transaksi `{ kategori, jumlah }` dengan `jumlah` dalam rupiah (bilangan bulat). Kembalikan array `{ kategori, total, jumlahTransaksi }` diurutkan dari total terbesar; jika total sama, urut abjad kategori.

Fungsi yang harus kamu ekspor:

```js
export function ringkasTransaksi(transaksi) { ... }
```

## Contoh

```js
ringkasTransaksi([{kategori:'makan',jumlah:25000},{kategori:'transport',jumlah:10000},{kategori:'makan',jumlah:15000}])  // → [{ kategori:'makan', total:40000, jumlahTransaksi:2 }, { kategori:'transport', total:10000, jumlahTransaksi:1 }]
```

## Kasus tepi yang wajib ditangani

- Transaksi dengan `jumlah` bukan bilangan bulat positif atau `kategori` kosong → lempar `RangeError` dengan pesan yang menyebut indeksnya
- Array kosong → `[]`
- Bukan array → lempar `TypeError`

## Aturan khusus

- Boleh memakai `.sort()` dengan fungsi pembanding di soal ini.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 20`. File kerangka disalin ke `progress/workspace/logika/20-ringkas-transaksi.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 20`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Pecah jadi tiga langkah: validasi, kelompokkan + jumlahkan (soal 09 dan 10), lalu urutkan.

</details>

<details><summary>Petunjuk 2</summary>

Kenapa uang disimpan sebagai bilangan bulat rupiah, bukan desimal? Coba `0.1 + 0.2` di Node.

</details>

<details><summary>Petunjuk 3</summary>

Fungsi pembanding `sort`: kembalikan negatif, nol, atau positif. Tulis aturan dua tingkatnya dengan kata sendiri dulu.

</details>

## Setelah lulus

Ini soal penutup: kalau bisa menjelaskan ketiga langkahnya dengan suara dalam 2 menit, kamu siap untuk soal wawancara tingkat pemula.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
