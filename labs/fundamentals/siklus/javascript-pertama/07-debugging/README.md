# Debugging — huruf kapital

Kembalikan nama dalam huruf kapital melalui metode string. Jelaskan bagaimana ejaan pengenal memengaruhi pemanggilan fungsi.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve("Nisa")` | `"NISA"` |
| `solve("")` | `""` |

**Gejala.** Pemanggilan menyatakan sebuah metode bukan fungsi. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/javascript-pertama/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/javascript-pertama/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji javascript-pertama debugging`.
