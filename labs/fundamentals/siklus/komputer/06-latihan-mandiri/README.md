# Latihan mandiri — sapaan terminal

Program menyapa pengguna. Orang sering tidak sengaja mengetik spasi berlebih.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `name` | nama pengguna, atau `undefined` kalau tidak diberikan |

**Hasil:** teks berpola `Halo, NAMA.`, diserahkan dengan `return`.

## Aturan

- Spasi di awal dan akhir nama dibuang.
- Kalau nama tidak diberikan, kosong, atau hanya berisi spasi, pakai `Pelajar`.
- Ada satu spasi setelah koma dan satu titik di akhir.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(" Nisa ")` | `"Halo, Nisa."` |
| `solve()` | `"Halo, Pelajar."` |
| `solve("   ")` | `"Halo, Pelajar."` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.

<details>
<summary>Petunjuk 1</summary>

`trim()` hanya bisa dipakai pada teks. Apa yang terjadi kalau `name` bernilai `undefined`?

</details>

<details>
<summary>Petunjuk 2</summary>

Ubah dulu `undefined` menjadi teks kosong, buang spasinya, lalu periksa apakah hasilnya kosong.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/komputer/mandiri.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/komputer/mandiri.mjs Nisa
npm run belajar -- uji komputer mandiri
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu mengerjakannya tanpa melihat jawaban lain.
