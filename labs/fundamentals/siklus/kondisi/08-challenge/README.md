# Tantangan penerapan — keputusan layanan

Kembalikan terima untuk reservasi yang benar dan jam mulai 480 hingga sebelum 960. Bila waktu di luar jam, kembalikan tutup. Bila jam buka tanpa reservasi, kembalikan perlu-reservasi. Tolak tipe selain boolean untuk hasReservation atau menit yang tidak valid dengan tidak-valid.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve(480, true)` | `"terima"` |
| `solve(480, false)` | `"perlu-reservasi"` |

Pertahankan uji yang sudah lulus. Tambahkan satu kasusmu sendiri dan jelaskan bagaimana aturan berubah dari soal mandiri.

Buka `progress/workspace/praktik/kondisi/tantangan.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/kondisi/tantangan.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji kondisi tantangan`.
