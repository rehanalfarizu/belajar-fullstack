# Mencari kesalahan — jumlah baki

Semua barang harus mendapat tempat di baki. Untuk 9 barang dan isi 4 per baki, program menjawab 2, padahal satu barang tidak kebagian.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `total` | jumlah semua barang |
| `capacity` | isi satu baki |

**Hasil:** jumlah baki paling sedikit yang cukup, diserahkan dengan `return`.

## Aturan

- Semua barang harus tertampung.
- Baki terakhir boleh tidak penuh.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(9, 4)` | `3` |
| `solve(8, 4)` | `2` |
| `solve(0, 4)` | `0` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Hitung 9 dibagi 4 dengan kalkulator. Lalu apa yang dilakukan pembulatannya?

</details>

<details>
<summary>Petunjuk 2</summary>

Lihat tabel tiga pertanyaan di teori. Soal ini termasuk pertanyaan yang mana?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/berpikir/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/berpikir/debugging.mjs
npm run belajar -- uji berpikir debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
