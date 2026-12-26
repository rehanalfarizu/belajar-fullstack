# Latihan terbimbing — status antrean

Layar loket menampilkan keadaan antrean.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `count` | jumlah orang, bilangan bulat 0 atau lebih |

**Hasil:** satu dari tiga teks, diserahkan dengan `return`.

## Aturan

- 0 orang: `kosong`. Baris ini sudah tersedia.
- 1 sampai 4 orang: `pendek`.
- 5 orang atau lebih: `panjang`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(0)` | `"kosong"` |
| `solve(4)` | `"pendek"` |
| `solve(5)` | `"panjang"` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Saat program sampai di `TODO`, jumlahnya pasti 1 atau lebih. Angka berapa yang memisahkan dua hasil yang tersisa?

</details>

<details>
<summary>Petunjuk 2</summary>

Cukup satu `if` dan satu hasil untuk selain itu.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/kondisi/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/kondisi/terbimbing.mjs
npm run belajar -- uji kondisi terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
