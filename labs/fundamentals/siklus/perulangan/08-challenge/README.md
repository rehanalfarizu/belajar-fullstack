# Tantangan — cari posisi pertama

Cari kapan pertama kali nilai sensor mencapai batas.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `values` | array angka |
| `threshold` | batas yang dicari |

**Hasil:** nomor indeks, atau `-1`, diserahkan dengan `return`.

## Aturan

- Kembalikan indeks nilai pertama yang lebih besar dari atau sama dengan `threshold`.
- Berhenti begitu ditemukan.
- Kalau tidak ada, kembalikan `-1`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([1, 4, 5], 4)` | `1` |
| `solve([4, 0], 4)` | `0` |
| `solve([1, 2], 4)` | `-1` |
| `solve([], 4)` | `-1` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Yang diminta adalah posisi, jadi pilih bentuk perulangan yang punya indeks.

</details>

<details>
<summary>Petunjuk 2</summary>

Lihat contoh `adaNegatif` di teori. Di mana hasil "tidak ada" ditaruh?

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/perulangan/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/perulangan/tantangan.mjs
npm run belajar -- uji perulangan tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
