# Latihan terbimbing — total dengan biaya tambahan

Harga barang kadang mendapat biaya tambahan, misalnya bungkus kado.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `price` | harga barang |
| `extra` | biaya tambahan, nilai bawaannya 0 |

**Hasil:** satu angka total, diserahkan dengan `return`.

## Aturan

- Hasilnya harga ditambah biaya tambahan.
- Kalau biaya tambahan tidak diberikan, hasilnya sama dengan harga.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(5)` | `5` |
| `solve(5, 2)` | `7` |
| `solve(5, 0)` | `5` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Nilai bawaan `extra = 0` sudah ditulis di baris pertama fungsi. Kamu tidak perlu memeriksanya lagi.

</details>

<details>
<summary>Petunjuk 2</summary>

Hasil harus diserahkan ke pemanggil, bukan hanya ditampilkan.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fungsi/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fungsi/terbimbing.mjs
npm run belajar -- uji fungsi terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
