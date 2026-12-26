# Mencari kesalahan — hitung nilai di bawah batas

Untuk `[1, 3, 4]` dengan batas 3, hasilnya seharusnya 1, tetapi program menjawab 2.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `values` | array angka |
| `threshold` | batasnya |

**Hasil:** banyaknya nilai di bawah batas, diserahkan dengan `return`.

## Aturan

- Hitung nilai yang kurang dari batas. Yang tepat sama tidak dihitung.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([1, 3, 4], 3)` | `1` |
| `solve([3], 3)` | `0` |
| `solve([], 3)` | `0` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Dua nilai ikut terhitung. Nilai mana yang seharusnya tidak ikut?

</details>

<details>
<summary>Petunjuk 2</summary>

`filter` menyimpan nilai yang syaratnya benar. Periksa tanda pembandingnya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fondasi/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fondasi/debugging.mjs
npm run belajar -- uji fondasi debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
