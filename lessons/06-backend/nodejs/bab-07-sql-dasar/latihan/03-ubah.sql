-- Node.js Bab 7 · Level 3: Mengubah data dengan aman
--
-- Setiap query wajib memakai RETURNING dengan kolom yang diminta. Query dijalankan berurutan
-- dari [1] sampai [4]. Setelah selesai, coba sendiri di psql: masukkan buku dengan stok -1,
-- dan anggota dengan NIM yang sudah ada. Salin kedua pesan error ke jawaban.md dan jelaskan
-- aturan mana yang menolak.
--
-- Uji dari folder lessons/06-backend/nodejs:
--   npm run uji -- bab-07-sql-dasar/latihan/03-ubah.test.mjs
--
-- Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).

-- [1] tambah buku "Refactoring" karya "Martin Fowler", teknologi, 2018, stok 2; kembalikan id dan judul


-- [2] tambah stok "Sang Pemimpi" sebanyak 3; kembalikan judul dan stok


-- [3] hapus buku teknologi yang stoknya 0; kembalikan judul


-- [4] tambah stok 1 untuk semua buku fiksi terbitan sebelum 1985; kembalikan judul dan stok
