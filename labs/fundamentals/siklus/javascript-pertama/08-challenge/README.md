# Tantangan — baris inventaris

Daftar inventaris menampilkan tempat dan nomor dalam satu kalimat.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `place` | nama tempat, boleh teks kosong |
| `number` | nomor berupa angka |

**Hasil:** teks berpola `Rak TEMPAT, nomor NOMOR`, diserahkan dengan `return`.

## Aturan

- Kalau `place` kosong, tulis `Tidak diketahui` sebagai nama tempat.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("A", 4)` | `"Rak A, nomor 4"` |
| `solve("", 0)` | `"Rak Tidak diketahui, nomor 0"` |
| `solve("B", 21)` | `"Rak B, nomor 21"` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Tentukan nama tempat yang dipakai lebih dulu, baru susun kalimatnya.

</details>

<details>
<summary>Petunjuk 2</summary>

Pola pemeriksaan teks kosong sudah ada di latihan terbimbing.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/javascript-pertama/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/javascript-pertama/tantangan.mjs
npm run belajar -- uji javascript-pertama tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
