# Latihan mandiri — jumlahkan stok dua rak

Stok dua rak diketik di dua kolom formulir, lalu dijumlahkan.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `first` | stok rak pertama, seharusnya teks |
| `second` | stok rak kedua, seharusnya teks |

**Hasil:** jumlah berupa angka, atau `null` kalau tidak sah, diserahkan dengan `return`.

## Aturan

- Kedua masukan harus memenuhi aturan latihan terbimbing.
- Kalau salah satu saja tidak sah, hasilnya `null`.
- Kalau hasil penjumlahannya bukan bilangan bulat aman, hasilnya `null`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("12", "3")` | `15` |
| `solve("0", "0")` | `0` |
| `solve("", "1")` | `null` |
| `solve(" 4", "3")` | `null` |
| `solve("9007199254740991", "1")` | `null` |
| `solve("2", 3)` | `null` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

Aturan yang sama dipakai untuk dua masukan. Periksa keduanya sebelum menjumlahkan.

</details>

<details>
<summary>Petunjuk 2</summary>

Setelah menjumlahkan, masih ada satu pemeriksaan sebelum `return`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/variabel/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/variabel/mandiri.mjs
npm run belajar -- uji variabel mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
