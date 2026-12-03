# Tantangan penerapan — pesanan dengan suplai cadangan

Kembalikan jumlah barang yang masih perlu dipesan setelah menggunakan stok. Cadangan harus tetap tersimpan. Bila stok kurang dari cadangan, anggap tidak ada stok yang bisa dipakai. Pesanan nol selalu menghasilkan nol.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve(9, 10, 3)` | `2` |
| `solve(4, 10, 3)` | `0` |

Pertahankan uji yang sudah lulus. Tambahkan satu kasusmu sendiri dan jelaskan bagaimana aturan berubah dari soal mandiri.

Buka `progress/workspace/praktik/berpikir/tantangan.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/berpikir/tantangan.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji berpikir tantangan`.
