# Latihan terbimbing — baris status

Sensor yang siap dipakai ditampilkan bersama namanya.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `name` | nama, selalu berupa teks tetapi boleh kosong |

**Hasil:** satu teks, diserahkan dengan `return`.

## Aturan

- Teks kosong `""` menghasilkan `Tanpa nama`. Baris ini sudah tersedia.
- Selain itu, hasilnya `Siap: ` diikuti namanya. Ada satu spasi setelah titik dua.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("Nisa")` | `"Siap: Nisa"` |
| `solve("")` | `"Tanpa nama"` |
| `solve("Rak B")` | `"Siap: Rak B"` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Lihat contoh `buatLabel` di teori. Bagian mana yang tetap dan bagian mana yang berubah?

</details>

<details>
<summary>Petunjuk 2</summary>

Pakai `return`, bukan `console.log`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/javascript-pertama/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/javascript-pertama/terbimbing.mjs
npm run belajar -- uji javascript-pertama terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
