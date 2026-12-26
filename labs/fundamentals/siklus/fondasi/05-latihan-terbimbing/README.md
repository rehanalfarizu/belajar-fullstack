# Latihan terbimbing — di bawah batas atau tidak

Program perlu tahu apakah sebuah nilai masih di bawah batas.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `value` | nilai yang diperiksa |
| `threshold` | batasnya |

**Hasil:** `true` atau `false`, diserahkan dengan `return`.

## Aturan

- Nilai di bawah batas: `true`.
- Nilai yang sama atau lebih: `false`. Kasus sama sudah tersedia.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(2, 3)` | `true` |
| `solve(3, 3)` | `false` |
| `solve(4, 3)` | `false` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Hasil perbandingan seperti `5 > 3` sudah berupa `true` atau `false`.

</details>

<details>
<summary>Petunjuk 2</summary>

Kamu bisa langsung memakai `return` pada perbandingannya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fondasi/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fondasi/terbimbing.mjs
npm run belajar -- uji fondasi terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
