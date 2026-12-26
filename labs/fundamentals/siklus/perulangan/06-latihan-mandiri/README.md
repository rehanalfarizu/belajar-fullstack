# Latihan mandiri — jumlah nilai yang mencapai batas

Dari catatan penjualan, jumlahkan hanya nilai yang mencapai batas tertentu.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `values` | array angka |
| `threshold` | batas terendah yang ikut dijumlahkan |

**Hasil:** satu angka total, diserahkan dengan `return`.

## Aturan

- Nilai yang lebih besar dari atau sama dengan `threshold` dijumlahkan.
- Nilai lain dilewati.
- Kalau tidak ada yang cocok atau array kosong, hasilnya 0.
- Pakai satu perulangan dan satu akumulator.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([2, 4, 5], 4)` | `9` |
| `solve([2, 2], 2)` | `4` |
| `solve([], 1)` | `0` |
| `solve([0, 1], 2)` | `0` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Bedanya dengan latihan terbimbing hanya dua: syaratnya, dan apa yang ditambahkan.

</details>

<details>
<summary>Petunjuk 2</summary>

Nilai yang tepat sama dengan batas ikut dijumlahkan. Tanda pembanding mana yang cocok?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/perulangan/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/perulangan/mandiri.mjs
npm run belajar -- uji perulangan mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
