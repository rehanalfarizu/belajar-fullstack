# Tantangan penerapan — pindahkan aturan ke daftar pesanan

Orders berisi objek { id, units }. Kembalikan { accepted, total } untuk pesanan dengan units lebih besar dari nol dan paling banyak maxUnits. Accepted memuat ID dalam urutan awal dan total adalah jumlah unitnya.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve([{"id":"A","units":0},{"id":"B","units":2},{"id":"C","units":3}], 2)` | `{"accepted":["B"],"total":2}` |
| `solve([], 5)` | `{"accepted":[],"total":0}` |

Pertahankan uji yang sudah lulus. Tambahkan satu kasusmu sendiri dan jelaskan bagaimana aturan berubah dari soal mandiri.

Buka `progress/workspace/praktik/fondasi/tantangan.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/fondasi/tantangan.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji fondasi tantangan`.
