# Mencari kesalahan — sisa kapasitas

Angka 5 tampil di terminal, tetapi pemanggil fungsi menerima `undefined`.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `capacity` | kapasitas |
| `used` | jumlah terpakai, tidak pernah melebihi kapasitas |

**Hasil:** sisa kapasitas berupa angka, diserahkan dengan `return`.

## Aturan

- Hasilnya kapasitas dikurangi jumlah terpakai.
- Hasil harus diterima pemanggil.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(8, 3)` | `5` |
| `solve(8, 8)` | `0` |
| `solve(0, 0)` | `0` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Hitungannya sudah benar. Apa bedanya menampilkan dengan menyerahkan?

</details>

<details>
<summary>Petunjuk 2</summary>

Baca lagi contoh `hanyaMencetak` di teori.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fungsi/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fungsi/debugging.mjs
npm run belajar -- uji fungsi debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
