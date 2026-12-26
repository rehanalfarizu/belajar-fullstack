# Mencari kesalahan — gabung dua jumlah

Stok 12 dan 3 seharusnya berjumlah 15, tetapi program menjawab 123.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `first` | teks digit yang sudah pasti sah |
| `second` | teks digit yang sudah pasti sah |

**Hasil:** jumlah berupa angka, diserahkan dengan `return`.

## Aturan

- Kedua nilai harus dijumlahkan sebagai angka.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("12", "3")` | `15` |
| `solve("0", "2")` | `2` |
| `solve("9", "10")` | `19` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Kerjakan kode di dalam kurung lebih dulu, seperti yang dilakukan JavaScript. Apa hasilnya?

</details>

<details>
<summary>Petunjuk 2</summary>

Kapan seharusnya teks diubah menjadi angka: sebelum atau sesudah `+`?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/variabel/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/variabel/debugging.mjs
npm run belajar -- uji variabel debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
