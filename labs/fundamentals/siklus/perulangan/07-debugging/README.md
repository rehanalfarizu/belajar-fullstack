# Debugging — jumlah semua nilai

Jumlahkan seluruh isi array. Daftar kosong menghasilkan nol.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve([2,4])` | `6` |
| `solve([])` | `0` |

**Gejala.** Jumlah untuk array berisi angka berubah menjadi NaN. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/perulangan/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/perulangan/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji perulangan debugging`.
