# Tantangan — pesanan dengan stok cadangan

Toko menerima pesanan. Sebagian stok adalah cadangan dan tidak boleh dipakai.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `requested` | jumlah barang yang dipesan |
| `stock` | jumlah stok di toko |
| `reserve` | jumlah cadangan yang harus tetap ada |

**Hasil:** jumlah barang yang masih harus dibeli dari pemasok, diserahkan dengan `return`.

## Aturan

- Stok yang boleh dipakai adalah stok dikurangi cadangan, paling kecil 0.
- Hasilnya adalah pesanan dikurangi stok yang boleh dipakai, paling kecil 0.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(9, 10, 3)` | `2` |
| `solve(4, 10, 3)` | `0` |
| `solve(4, 2, 3)` | `4` |
| `solve(0, 2, 3)` | `0` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Kerjakan contoh pertama dengan tangan: dari 10 stok dengan cadangan 3, berapa yang boleh dipakai?

</details>

<details>
<summary>Petunjuk 2</summary>

Selesaikan dalam dua langkah. Batas "paling kecil 0" berlaku di kedua langkah.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/berpikir/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/berpikir/tantangan.mjs
npm run belajar -- uji berpikir tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
