# Latihan terbimbing — hitung rak terisi

Petugas ingin tahu berapa rak yang masih ada isinya.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `stocks` | array stok setiap rak |

**Hasil:** banyaknya rak yang stoknya lebih dari 0, diserahkan dengan `return`.

## Aturan

- Rak dengan stok lebih dari 0 dihitung satu.
- Rak dengan stok 0 tidak dihitung.
- Array kosong menghasilkan 0.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([2, 0, 1])` | `2` |
| `solve([])` | `0` |
| `solve([0, 0])` | `0` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Kamu menghitung **banyaknya rak**, bukan jumlah barang. Berapa yang ditambahkan setiap kali cocok?

</details>

<details>
<summary>Petunjuk 2</summary>

Taruh `if` di dalam perulangan, lalu ubah `count` hanya kalau syaratnya benar.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/perulangan/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/perulangan/terbimbing.mjs
npm run belajar -- uji perulangan terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
