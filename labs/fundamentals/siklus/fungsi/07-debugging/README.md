# Debugging — hasil kapasitas

Kembalikan kapasitas dikurangi jumlah terpakai. used selalu berada dalam kapasitas.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve(8, 3)` | `5` |
| `solve(8, 8)` | `0` |

**Gejala.** Pemanggil menerima undefined, padahal angka tercetak di terminal. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/fungsi/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/fungsi/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji fungsi debugging`.
