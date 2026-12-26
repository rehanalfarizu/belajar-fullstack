# Latihan terbimbing — label sesi

Program menampilkan nama sesi belajar yang diberikan lewat terminal.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `name` | nama sesi, atau `undefined` kalau tidak diberikan |

**Hasil:** satu teks, diserahkan dengan `return`.

## Aturan

- Kalau `name` tidak diberikan, hasilnya `Sesi umum`. Baris ini sudah tersedia.
- Kalau diberikan, hasilnya `Sesi: ` diikuti nama itu apa adanya. Ada satu spasi setelah titik dua.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve()` | `"Sesi umum"` |
| `solve("Nisa")` | `"Sesi: Nisa"` |
| `solve("ruang dua")` | `"Sesi: ruang dua"` |

## Langkah

1. Pilih satu contoh di tabel dan kerjakan dengan tangan.
2. Isi bagian `TODO`. Baris yang sudah tersedia jangan diubah.
3. Hapus baris `throw new Error(...)` setelah kodemu siap. Baris itu hanya penanda bahwa bagian ini belum dikerjakan.

<details>
<summary>Petunjuk 1</summary>

Program hanya sampai ke `TODO` kalau `name` ada isinya.

</details>

<details>
<summary>Petunjuk 2</summary>

Susun kalimatnya dengan *backtick* dan `${...}`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/komputer/terbimbing.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/komputer/terbimbing.mjs Nisa
npm run belajar -- uji komputer terbimbing
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi baris.
