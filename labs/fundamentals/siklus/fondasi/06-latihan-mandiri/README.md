# Latihan mandiri — buku yang perlu dipesan ulang

Petugas membuat daftar judul yang harus dipesan lagi.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `books` | array buku berbentuk `{ title, stock }` |
| `threshold` | batas stok |

**Hasil:** array judul, diserahkan dengan `return`.

## Aturan

- Ambil judul yang stoknya kurang dari `threshold`. Yang tepat sama tidak ikut.
- Urutannya sama dengan data asal.
- Jangan mengubah data asal.
- Kerjakan dari berkas kosong, tanpa melihat jawaban materi sebelumnya.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([{ title: "A", stock: 0 }, { title: "B", stock: 2 }, { title: "C", stock: 1 }], 2)` | `["A", "C"]` |
| `solve([], 3)` | `[]` |
| `solve([{ title: "A", stock: 0 }], 0)` | `[]` |
| `solve([{ title: "C", stock: 1 }, { title: "A", stock: 0 }], 2)` | `["C", "A"]` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Tulis dulu lima langkah dari teori. Kasus mana yang tepat di batas?

</details>

<details>
<summary>Petunjuk 2</summary>

Soal ini gabungan perulangan, satu syarat, dan array baru.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fondasi/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fondasi/mandiri.mjs
npm run belajar -- uji fondasi mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
