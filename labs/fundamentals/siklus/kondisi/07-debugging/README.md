# Debugging — batas waktu

Tolak saat menit 960 atau lebih. Terima sebelum itu. Masukan dijamin bilangan bulat valid.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve(959)` | `"terima"` |
| `solve(960)` | `"tolak"` |

**Gejala.** Peminjaman tepat pada waktu tutup masih diterima. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/kondisi/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/kondisi/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji kondisi debugging`.
