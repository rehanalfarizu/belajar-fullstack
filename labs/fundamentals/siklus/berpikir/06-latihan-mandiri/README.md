# Latihan mandiri — kemasan penuh dan sisa

Barang dimasukkan ke kemasan. Kamu perlu tahu berapa kemasan yang penuh dan berapa barang yang belum masuk kemasan penuh.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `total` | jumlah semua barang |
| `capacity` | isi satu kemasan |

**Hasil:** objek `{ full, remaining }`, diserahkan dengan `return`.

## Aturan

- `full` adalah jumlah kemasan yang terisi penuh.
- `remaining` adalah jumlah barang yang tersisa.
- Tulis pseudocode dan tabel untuk 9, 8, dan 0 barang sebelum membuat kode.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(9, 4)` | `{ full: 2, remaining: 1 }` |
| `solve(8, 4)` | `{ full: 2, remaining: 0 }` |
| `solve(0, 4)` | `{ full: 0, remaining: 0 }` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Pakai dua alat dari teori: satu untuk pembulatan ke bawah, satu untuk sisa bagi.

</details>

<details>
<summary>Petunjuk 2</summary>

Hitung kedua nilai lebih dulu, lalu gabungkan menjadi satu objek.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/berpikir/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/berpikir/mandiri.mjs
npm run belajar -- uji berpikir mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
