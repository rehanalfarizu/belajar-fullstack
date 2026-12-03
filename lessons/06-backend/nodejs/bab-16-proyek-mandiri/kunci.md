# Rubrik Bab 16. API Kas dan Stok

[Kembali ke brief](materi.md)

Bukan kunci jawaban. Nilai hasilmu sendiri dengan jujur, lalu minta satu orang lain menilai bagian yang
bisa mereka nilai.

| Aspek | 0: belum | 1: sebagian | 2: baik |
|---|---|---|---|
| Rancangan data | tabel campur aduk | relasi benar, harga tidak disimpan per transaksi | relasi benar, harga dan pencatat tersimpan, aturan `CHECK` |
| Kebenaran uang dan stok | total dari klien / stok bisa negatif | benar tapi tanpa transaksi | dihitung server, dalam transaksi, aman bersamaan |
| Keamanan | SQL disusun dari teks / password asli | sebagian rute tanpa cek peran | semua rute dicek, query berparameter, hash, cookie HttpOnly |
| Validasi dan error | tidak ada | ada, format berbeda-beda | Zod di semua masukan, satu format error |
| Struktur dan uji | satu file | berlapis tanpa uji | berlapis + ≥ 15 uji lulus, termasuk uji bersamaan |
| Dokumentasi | tidak ada | README tanpa contoh | README, daftar endpoint, contoh `curl`, catatan proses |

Skor maksimal 12. Lulus: minimal 10.

## Pertanyaan refleksi

Jawab di `latihan/catatan-proses.md`, bagian 5. Pertanyaan seperti ini sering muncul di interview backend.

1. Kenapa total transaksi harus dihitung di server?
2. Ceritakan satu bug yang hanya muncul saat dua permintaan datang bersamaan. Bagaimana kamu
   mereproduksinya dalam uji?
3. Apa yang terjadi pada laporan bulan lalu kalau harga barang diubah hari ini? Bagaimana rancanganmu
   mencegahnya?
4. Kalau usahanya membuka cabang kedua, apa yang perlu diubah di tabel?
