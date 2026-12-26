# Mencari kesalahan — jumlah semua nilai

Jumlah `[2, 4]` seharusnya 6, tetapi program menjawab `NaN`.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `values` | array angka |

**Hasil:** jumlah semua angka, diserahkan dengan `return`.

## Aturan

- Semua nilai dijumlahkan tepat satu kali.
- Array kosong menghasilkan 0.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([2, 4])` | `6` |
| `solve([])` | `0` |
| `solve([7])` | `7` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Tampilkan `index` dan `values[index]` di setiap putaran. Putaran mana yang aneh?

</details>

<details>
<summary>Petunjuk 2</summary>

Array berisi 2 nilai punya indeks 0 dan 1. Sampai indeks berapa perulangan ini berjalan?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/perulangan/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/perulangan/debugging.mjs
npm run belajar -- uji perulangan debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
