# Tantangan — mode ringkas

Banyak program terminal punya pilihan yang diawali `--`, misalnya `--ringkas`.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `mode` | teks pilihan, atau `undefined` kalau tidak diberikan |

**Hasil:** nama mode, diserahkan dengan `return`.

## Aturan

- `--ringkas` menghasilkan `Ringkas`.
- `--lengkap` menghasilkan `Lengkap`.
- Selain itu, termasuk tidak diberikan, menghasilkan `Mode tidak dikenal`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve("--ringkas")` | `"Ringkas"` |
| `solve("--lengkap")` | `"Lengkap"` |
| `solve()` | `"Mode tidak dikenal"` |
| `solve("--acak")` | `"Mode tidak dikenal"` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Bandingkan teksnya secara persis dengan `===`, termasuk dua tanda hubungnya.

</details>

<details>
<summary>Petunjuk 2</summary>

Taruh hasil untuk "selain itu" di paling akhir.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/komputer/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/komputer/tantangan.mjs --ringkas
npm run belajar -- uji komputer tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
