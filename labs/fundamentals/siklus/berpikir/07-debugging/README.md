# Debugging — jumlah baki yang diperlukan

Hitung berapa baki minimal untuk menampung seluruh barang. Baki terakhir boleh terisi sebagian.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve(9, 4)` | `3` |
| `solve(8, 4)` | `2` |

**Gejala.** Aturan penyediaan baki memberi terlalu sedikit baki pada jumlah yang tidak habis dibagi. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/berpikir/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/berpikir/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji berpikir debugging`.
