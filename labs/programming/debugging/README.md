# Laboratorium penelusuran galat — Rata-rata stok

**ID `debug` · Kesulitan 2 · Prasyarat `fungsi` · 30 menit**

[Contoh](contoh.mjs) menghitung rata-rata stok yang sudah dicatat.
Nilai `-1` berarti stok belum diperiksa. Stok nol tetap dihitung.
Jika tak ada data yang sudah diperiksa, fungsi mengembalikan `null`.

| Masukan | Hasil yang diharapkan |
|---|---:|
| `[3, -1, 5]` | 4 |
| `[0, 6]` | 3 |
| `[-1, -1]` | `null` |
| `[]` | `null` |

1. Jalankan `node labs/programming/debugging/contoh.mjs`. Catat hasil aktual
   dan selisih dengan tabel. Uji dengan
   `node --test labs/programming/debugging/latihan.test.mjs`.
2. Tulis dua dugaan. Periksa pembilang dan pembagi secara terpisah.
   Di VS Code pilih **Run and Debug → Akademi: telusuri latihan galat**,
   lalu pasang breakpoint pada baris `return` di fungsi.
3. Pada panel **Variables**, amati `values` dan `recorded`.
   Telusuri array mana yang menjadi dasar perhitungan pada setiap langkah.
4. Perbaiki penyebab di `contoh.mjs`. Jalankan ulang empat kasus.
   Kemudian buat satu kasus baru di mana jumlah nilai yang dilewati berbeda.

Jika debugger melewati fungsi, lihat tanda merah pada breakpoint dan
pastikan berkas yang diluncurkan adalah `contoh.mjs`. Bila hasil menjadi
`NaN`, periksa kondisi saat tidak ada data yang dapat dipakai.

Kriteria lulusnya adalah penyebab dapat dijelaskan dari hasil pengamatan
dan uji kasus lama serta baru lulus. Bukti tingkat 5 menyertakan hasil
uji sebelum dan sesudah perbaikan. [Perbaikan acuan](acuan.mjs)
