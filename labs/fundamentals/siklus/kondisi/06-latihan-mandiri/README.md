# Latihan mandiri — jadwal buka

Perpustakaan buka pukul 08.00 sampai sebelum pukul 16.00. Waktu ditulis dalam menit sejak tengah malam.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `minute` | waktu dalam menit, seharusnya bilangan bulat 0 sampai 1439 |

**Hasil:** `buka`, `tutup`, atau `tidak-valid`, diserahkan dengan `return`.

## Aturan

- 480 sampai 959: `buka`. Tepat 960 sudah `tutup`.
- Waktu sah lainnya: `tutup`.
- Bukan bilangan bulat, kurang dari 0, atau lebih dari 1439: `tidak-valid`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(479)` | `"tutup"` |
| `solve(480)` | `"buka"` |
| `solve(959)` | `"buka"` |
| `solve(960)` | `"tutup"` |
| `solve("480")` | `"tidak-valid"` |
| `solve(1440)` | `"tidak-valid"` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Tangani dulu masukan yang tidak sah di paling atas.

</details>

<details>
<summary>Petunjuk 2</summary>

Untuk jam buka, dua syarat harus benar bersamaan. Apakah 480 ikut? Apakah 960 ikut?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/kondisi/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/kondisi/mandiri.mjs
npm run belajar -- uji kondisi mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
