# Tantangan — label stok tersedia

Sebagian stok sudah dipesan. Layar menampilkan yang masih bisa dibeli.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `total` | jumlah semua stok |
| `reserved` | jumlah yang sudah dipesan |

**Hasil:** teks berpola `Tersedia: ANGKA`, diserahkan dengan `return`.

## Aturan

- Yang tersedia adalah total dikurangi yang dipesan, paling kecil 0.
- Hitung angkanya di fungsi pembantu. `solve` menyusun teksnya.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(12, 3)` | `"Tersedia: 9"` |
| `solve(5, 8)` | `"Tersedia: 0"` |
| `solve(0, 0)` | `"Tersedia: 0"` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Fungsi pembantu mengembalikan angka, bukan teks.

</details>

<details>
<summary>Petunjuk 2</summary>

Untuk batas paling kecil 0, lihat `Math.max` di teori `berpikir`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fungsi/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fungsi/tantangan.mjs
npm run belajar -- uji fungsi tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
