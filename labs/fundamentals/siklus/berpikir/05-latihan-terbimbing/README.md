# Latihan terbimbing — sisa tempat duduk

Layar di pintu ruangan menampilkan jumlah kursi kosong.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `capacity` | jumlah semua kursi |
| `occupied` | jumlah kursi yang terisi |

**Hasil:** jumlah kursi kosong, diserahkan dengan `return`.

## Aturan

- Kursi kosong adalah semua kursi dikurangi yang terisi.
- Kalau yang terisi sama dengan atau melebihi jumlah kursi, hasilnya 0. Baris ini sudah tersedia.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(12, 9)` | `3` |
| `solve(12, 12)` | `0` |
| `solve(12, 13)` | `0` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Kerjakan kasus 12 kursi dan 9 terisi di kertas. Operasi apa yang kamu pakai?

</details>

<details>
<summary>Petunjuk 2</summary>

Tulis operasi yang sama dengan nama parameternya, lalu `return` hasilnya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/berpikir/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/berpikir/terbimbing.mjs
npm run belajar -- uji berpikir terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
