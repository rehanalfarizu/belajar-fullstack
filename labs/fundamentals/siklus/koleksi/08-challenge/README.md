# Tantangan — ringkasan stok rendah

Petugas perlu tahu judul yang stoknya menipis, dan berapa sisa barangnya.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `books` | array buku berbentuk `{ title, stock }` |
| `threshold` | batas stok rendah |

**Hasil:** objek `{ titles, units }`, diserahkan dengan `return`.

## Aturan

- Buku dengan stok kurang dari `threshold` ikut. Yang tepat sama tidak ikut.
- `titles` adalah array judulnya, urutannya sama dengan data asal.
- `units` adalah jumlah stok semua buku yang ikut.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([{ title: "A", stock: 0 }, { title: "B", stock: 2 }, { title: "C", stock: 1 }], 2)` | `{ titles: ["A", "C"], units: 1 }` |
| `solve([], 2)` | `{ titles: [], units: 0 }` |
| `solve([{ title: "A", stock: 2 }], 2)` | `{ titles: [], units: 0 }` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Siapkan dua penyimpan sebelum perulangan: satu array dan satu angka.

</details>

<details>
<summary>Petunjuk 2</summary>

Keduanya diubah di dalam `if` yang sama.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/koleksi/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/koleksi/tantangan.mjs
npm run belajar -- uji koleksi tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
