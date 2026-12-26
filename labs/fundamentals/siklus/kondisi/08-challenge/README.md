# Tantangan — keputusan layanan

Loket menerima tamu pada jam buka, dan tamu harus sudah membuat reservasi.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `minute` | waktu dalam menit, seharusnya bilangan bulat 0 sampai 1439 |
| `hasReservation` | sudah reservasi atau belum, seharusnya `true` atau `false` |

**Hasil:** satu dari empat teks, diserahkan dengan `return`.

## Aturan

- Menit tidak sah, atau `hasReservation` bukan boolean: `tidak-valid`.
- Di luar menit 480 sampai 959: `tutup`, walaupun punya reservasi.
- Jam buka tanpa reservasi: `perlu-reservasi`.
- Jam buka dengan reservasi: `terima`.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve(480, true)` | `"terima"` |
| `solve(480, false)` | `"perlu-reservasi"` |
| `solve(960, true)` | `"tutup"` |
| `solve(480, "true")` | `"tidak-valid"` |
| `solve(-1, false)` | `"tidak-valid"` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Urutan aturan di atas adalah urutan pemeriksaannya.

</details>

<details>
<summary>Petunjuk 2</summary>

Teks `"true"` bukan boolean. Lihat cara memeriksa tipe boolean di teori.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/kondisi/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/kondisi/tantangan.mjs
npm run belajar -- uji kondisi tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
