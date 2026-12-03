# Rubrik Bab 14. Aplikasi Kasir dan Dasbor

[Kembali ke brief](materi.md)

| Aspek | 0: belum | 1: sebagian | 2: baik |
|---|---|---|---|
| Kecepatan kasir | lebih lambat dari cara lama | sama | lebih cepat, terukur |
| Kebenaran angka | sering beda dengan API | beda di kasus tepi | selalu dari API, format Rupiah benar |
| Keadaan data | layar kosong saat memuat/error | sebagian halaman | empat keadaan di semua halaman |
| Peran dan keamanan | kasir bisa membuka dasbor | disembunyikan di frontend saja | disembunyikan + ditolak API |
| Struktur dan uji | satu file besar | komponen tanpa uji | api.js, reducer, komponen + ≥ 15 uji lulus |
| Dipakai sungguhan | belum | dicoba sekali | dipakai ≥ 3 hari, ada perbaikan dari tanggapan |

Skor maksimal 12. Lulus: minimal 10.

## Pertanyaan refleksi

1. Apa yang paling memperlambat kasir di versi pertamamu, dan bagaimana kamu menemukannya?
2. Kenapa total di layar tidak boleh menjadi angka resmi?
3. Bagian mana yang paling sulit diuji, dan bagaimana kamu mengujinya?
4. Kalau usahanya ingin aplikasi ini bisa dipakai saat internet mati, apa yang perlu berubah?
