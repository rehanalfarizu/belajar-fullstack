# Latihan mandiri — label rak

Setiap rak diberi label dari huruf tempat dan nomornya.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `place` | nama tempat berupa teks |
| `number` | nomor berupa angka |

**Hasil:** teks berpola `TEMPAT-NOMOR`, diserahkan dengan `return`.

## Aturan

- Hubungkan keduanya dengan tanda hubung `-`.
- Jangan menambahkan spasi.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("A", 4)` | `"A-4"` |
| `solve("B", 0)` | `"B-0"` |
| `solve("Rak utama", 12)` | `"Rak utama-12"` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Nomor 0 tetap harus tampil sebagai 0.

</details>

<details>
<summary>Petunjuk 2</summary>

Dua bagian `${...}` boleh berada dalam satu teks.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/javascript-pertama/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/javascript-pertama/mandiri.mjs
npm run belajar -- uji javascript-pertama mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
