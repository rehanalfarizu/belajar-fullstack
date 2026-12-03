# Debugging — label program

Kembalikan Peserta: diikuti nama argumen. Gunakan Anonim ketika nama tidak disediakan. Jalankan langsung dengan argumen Nisa.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve("Nisa")` | `"Peserta: Nisa"` |
| `solve()` | `"Peserta: Anonim"` |

**Gejala.** Saat dijalankan dengan argumen Nisa, pesan tidak menyapa Nisa. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/komputer/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/komputer/debugging.mjs Nisa`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji komputer debugging`.
