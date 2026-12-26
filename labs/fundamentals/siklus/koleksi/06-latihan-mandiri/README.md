# Latihan mandiri — buku yang bisa dipinjam

Pengunjung hanya ingin melihat buku yang stoknya masih ada.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `books` | array buku berbentuk `{ title, stock }` |

**Hasil:** array judul, diserahkan dengan `return`.

## Aturan

- Ambil judul buku yang stoknya lebih dari 0.
- Urutannya sama dengan data asal.
- Jangan mengubah data asal.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([{ title: "A", stock: 0 }, { title: "B", stock: 2 }, { title: "C", stock: 1 }])` | `["B", "C"]` |
| `solve([])` | `[]` |
| `solve([{ title: "A", stock: 0 }])` | `[]` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Mulai dari cara kerja latihan terbimbing, lalu tambahkan satu syarat.

</details>

<details>
<summary>Petunjuk 2</summary>

Syaratnya memeriksa stok, tetapi yang dimasukkan ke hasil adalah judul.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/koleksi/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/koleksi/mandiri.mjs
npm run belajar -- uji koleksi mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
