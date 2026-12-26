# Tantangan — jumlah dalam batas

Pembeli mengetik jumlah barang. Jumlahnya tidak boleh melewati batas per orang.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `raw` | jumlah yang diketik, seharusnya teks |
| `max` | batas tertinggi berupa angka |

**Hasil:** angka, atau `null` kalau tidak sah, diserahkan dengan `return`.

## Aturan

- `raw` harus memenuhi aturan latihan terbimbing.
- Angka yang sama dengan `max` masih boleh.
- Angka di atas `max` menghasilkan `null`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("04", 4)` | `4` |
| `solve("5", 4)` | `null` |
| `solve("0", 0)` | `0` |
| `solve("", 2)` | `null` |
| `solve("-1", 2)` | `null` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Mulai dari langkah latihan terbimbing, lalu tambahkan satu pemeriksaan.

</details>

<details>
<summary>Petunjuk 2</summary>

Bandingkan setelah menjadi angka, bukan saat masih teks.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/variabel/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/variabel/tantangan.mjs
npm run belajar -- uji variabel tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
