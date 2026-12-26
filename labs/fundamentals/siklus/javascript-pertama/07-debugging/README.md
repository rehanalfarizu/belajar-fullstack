# Mencari kesalahan — huruf kapital

Program berhenti dengan pesan `name.toUppercase is not a function`.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `name` | nama berupa teks |

**Hasil:** nama yang sama dalam huruf besar semua, diserahkan dengan `return`.

## Aturan

- Pakai metode bawaan teks. Jangan mengganti huruf satu per satu.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("Nisa")` | `"NISA"` |
| `solve("")` | `""` |
| `solve("rak 2")` | `"RAK 2"` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Pesan itu berarti nama yang dipanggil tidak dikenal sebagai fungsi. Baca lagi bagian huruf besar dan kecil di teori.

</details>

<details>
<summary>Petunjuk 2</summary>

Bandingkan ejaannya dengan `toLowerCase`, metode kebalikannya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/javascript-pertama/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/javascript-pertama/debugging.mjs
npm run belajar -- uji javascript-pertama debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
