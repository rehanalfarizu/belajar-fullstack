# Debugging — stok berdasarkan judul

Kembalikan stok bila buku ditemukan. Pakai null hanya saat judul tidak ditemukan.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve([{"title":"A","stock":0}], "A")` | `0` |
| `solve([{"title":"B","stock":4}], "B")` | `4` |

**Gejala.** Judul dengan stok nol dianggap tidak ditemukan. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/koleksi/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/koleksi/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji koleksi debugging`.
