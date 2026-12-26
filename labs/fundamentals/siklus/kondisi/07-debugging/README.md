# Mencari kesalahan — batas waktu

Peminjaman tepat pukul 16.00 masih diterima, padahal loket sudah tutup.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `minute` | waktu dalam menit yang sudah pasti sah |

**Hasil:** `terima` atau `tolak`, diserahkan dengan `return`.

## Aturan

- Sebelum menit 960: `terima`.
- Menit 960 atau lebih: `tolak`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(959)` | `"terima"` |
| `solve(960)` | `"tolak"` |
| `solve(961)` | `"tolak"` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Kasus mana yang gagal, dan apa istimewanya angka itu?

</details>

<details>
<summary>Petunjuk 2</summary>

Baca kondisinya keras-keras. Apakah angka batasnya ikut diterima?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/kondisi/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/kondisi/debugging.mjs
npm run belajar -- uji kondisi debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
