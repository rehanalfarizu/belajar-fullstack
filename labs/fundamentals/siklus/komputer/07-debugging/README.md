# Mencari kesalahan — label program

Program seharusnya menampilkan nama peserta, tetapi yang muncul sebuah lokasi berkas.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `name` | nama peserta, atau `undefined` kalau tidak diberikan |

**Hasil:** teks berpola `Peserta: NAMA`, diserahkan dengan `return`.

## Aturan

- Tampilkan nama yang diterima `solve`.
- Kalau nama tidak diberikan, pakai `Anonim`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("Nisa")` | `"Peserta: Nisa"` |
| `solve()` | `"Peserta: Anonim"` |
| `solve("Ruang Dua")` | `"Peserta: Ruang Dua"` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Lihat nilai yang disisipkan ke kalimat. Dari mana asalnya?

</details>

<details>
<summary>Petunjuk 2</summary>

Fungsi sudah menerima nama lewat parameter. Apakah parameter itu dipakai?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/komputer/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/komputer/debugging.mjs Nisa
npm run belajar -- uji komputer debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
