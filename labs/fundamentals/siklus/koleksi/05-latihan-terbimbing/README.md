# Latihan terbimbing — daftar judul

Halaman katalog hanya membutuhkan judul bukunya.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `books` | array buku berbentuk `{ title, stock }` |

**Hasil:** array judul, diserahkan dengan `return`.

## Aturan

- Masukkan judul setiap buku, dengan urutan yang sama.
- Array kosong menghasilkan array kosong `[]`.
- Jangan mengubah data asal.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([{ title: "Laut", stock: 0 }, { title: "Bumi", stock: 2 }])` | `["Laut", "Bumi"]` |
| `solve([])` | `[]` |
| `solve([{ title: "Sore", stock: 1 }])` | `["Sore"]` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Di setiap putaran, `book` adalah satu objek. Properti mana yang kamu perlukan?

</details>

<details>
<summary>Petunjuk 2</summary>

Tambahkan ke `titles` dengan `push`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/koleksi/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/koleksi/terbimbing.mjs
npm run belajar -- uji koleksi terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
