# Tantangan — pesanan yang diterima

Toko menerima pesanan selama jumlahnya masuk akal.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `orders` | array pesanan berbentuk `{ id, units }` |
| `maxUnits` | jumlah tertinggi per pesanan |

**Hasil:** objek `{ accepted, total }`, diserahkan dengan `return`.

## Aturan

- Pesanan diterima kalau `units` lebih dari 0 dan paling banyak `maxUnits`.
- `accepted` adalah array `id` yang diterima, urutannya sama dengan data asal.
- `total` adalah jumlah `units` dari pesanan yang diterima.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([{ id: "A", units: 0 }, { id: "B", units: 2 }, { id: "C", units: 3 }], 2)` | `{ accepted: ["B"], total: 2 }` |
| `solve([], 5)` | `{ accepted: [], total: 0 }` |
| `solve([{ id: "B", units: 2 }, { id: "A", units: 1 }], 2)` | `{ accepted: ["B", "A"], total: 3 }` |

## Langkah

1. Kerjakan dua contoh dengan tangan, termasuk satu yang tepat di batas atau kosong.
2. Tulis langkahnya dalam bahasa Indonesia sebagai komentar di dalam fungsi.
3. Ubah setiap langkah menjadi kode, lalu hapus baris `throw new Error(...)`.
4. Setelah lulus, buat satu contoh sendiri dan tebak hasilnya sebelum menjalankan.

<details>
<summary>Petunjuk 1</summary>

Terjemahkan "paling banyak" dengan tabel di teori.

</details>

<details>
<summary>Petunjuk 2</summary>

Polanya sama dengan soal yang mengembalikan dua hasil di materi `koleksi`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/fondasi/tantangan.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/fondasi/tantangan.mjs
npm run belajar -- uji fondasi tantangan
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan bedanya dengan soal mandiri.
