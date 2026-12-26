# Latihan terbimbing — ubah teks menjadi jumlah barang

Jumlah barang datang dari formulir sebagai teks. Teks yang salah tidak boleh ikut dihitung.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `text` | nilai dari formulir, seharusnya teks |

**Hasil:** angka, atau `null` kalau tidak sah, diserahkan dengan `return`.

## Aturan

- Teks yang seluruhnya digit 0 sampai 9 diubah menjadi angka.
- Teks kosong, huruf, spasi, tanda minus, dan titik menghasilkan `null`.
- Nilai yang bukan teks, misalnya angka `12` tanpa kutip, juga menghasilkan `null`.
- Angka yang bukan bilangan bulat aman menghasilkan `null`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("12")` | `12` |
| `solve("000")` | `0` |
| `solve("")` | `null` |
| `solve("1e3")` | `null` |
| `solve(12)` | `null` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Kerjakan berurutan: periksa tipenya, periksa polanya, ubah menjadi angka, lalu periksa apakah aman.

</details>

<details>
<summary>Petunjuk 2</summary>

Contoh pola huruf ada di teori. Ganti bagian `[A-Z]` supaya hanya menerima digit.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/variabel/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/variabel/terbimbing.mjs
npm run belajar -- uji variabel terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
