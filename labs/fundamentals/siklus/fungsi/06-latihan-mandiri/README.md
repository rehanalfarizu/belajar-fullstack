# Latihan mandiri — pembagian kotak dengan fungsi pembantu

Barang dimasukkan ke kotak. Perhitungannya dipecah menjadi fungsi kecil.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `count` | jumlah barang |
| `perBox` | isi satu kotak, selalu lebih dari 0 |

**Hasil:** objek `{ full, remainder }`, diserahkan dengan `return`.

## Aturan

- `full` adalah jumlah kotak yang terisi penuh.
- `remainder` adalah jumlah barang yang tersisa.
- Buat minimal satu fungsi pembantu di luar `solve`, dan panggil dari `solve`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(11, 4)` | `{ full: 2, remainder: 3 }` |
| `solve(8, 4)` | `{ full: 2, remainder: 0 }` |
| `solve(0, 4)` | `{ full: 0, remainder: 0 }` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Rumusnya sama dengan latihan mandiri di materi `berpikir`. Yang baru adalah memecahnya.

</details>

<details>
<summary>Petunjuk 2</summary>

Fungsi pembantu perlu menerima kedua angka lewat parameter dan memakai `return`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fungsi/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fungsi/mandiri.mjs
npm run belajar -- uji fungsi mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
