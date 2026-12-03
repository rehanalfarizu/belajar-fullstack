# Debugging — hitung entri di bawah batas

Hitung banyaknya nilai yang secara ketat lebih kecil dari batas.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve([1,3,4], 3)` | `1` |
| `solve([3], 3)` | `0` |

**Gejala.** Daftar hasil mengandung nilai yang persis sama dengan batas. Jalankan uji sebelum mengubah kode. Buat dua dugaan dan amati variabel pada breakpoint. Buka [panduan diagnosis](../10-troubleshooting.md) jika buntu.

Buka `progress/workspace/praktik/fondasi/debugging.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/fondasi/debugging.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji fondasi debugging`.
