# Tantangan penerapan — ringkasan stok rendah

Kembalikan { titles, units } untuk semua entri yang stoknya kurang dari threshold. titles berisi judul dalam urutan asal dan units adalah total stok judul tersebut. Nilai tepat pada ambang tidak masuk hasil.

| Panggilan | Hasil yang diharapkan |
|---|---|
| `solve([{"title":"A","stock":0},{"title":"B","stock":2},{"title":"C","stock":1}], 2)` | `{"titles":["A","C"],"units":1}` |
| `solve([], 2)` | `{"titles":[],"units":0}` |

Pertahankan uji yang sudah lulus. Tambahkan satu kasusmu sendiri dan jelaskan bagaimana aturan berubah dari soal mandiri.

Buka `progress/workspace/praktik/koleksi/tantangan.mjs` di VS Code.
Jalankan `node progress/workspace/praktik/koleksi/tantangan.mjs`
untuk mencoba contoh di berkas. Periksa seluruh kontrak dengan
`npm run belajar -- uji koleksi tantangan`.
