-- Node.js Bab 8 · Level 3: Merancang tabel baru: ulasan
--
-- Perpustakaan ingin anggota bisa memberi ulasan buku. Rancang tabel ulasan: setiap ulasan
-- milik satu anggota dan satu buku (foreign key), punya nilai 1 sampai 5, komentar boleh
-- kosong, dan waktu dibuat (TIMESTAMPTZ, otomatis diisi saat ini). Satu anggota hanya boleh
-- mengulas satu buku sekali. Uji akan mencoba memasukkan data yang melanggar setiap aturan dan
-- memastikan database menolaknya.
--
-- Uji dari folder lessons/06-backend/nodejs:
--   npm run uji -- bab-08-sql-relasi/latihan/03-ulasan.test.mjs
--
-- Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).

-- [1] CREATE TABLE ulasan (...)


-- [2] masukkan 4 ulasan (satu INSERT boleh berisi banyak baris):
--     Sari (anggota 1) untuk Laskar Pelangi (buku 1): nilai 5, komentar 'Mengharukan'
--     Dodi (anggota 2) untuk Bumi Manusia (buku 3): nilai 4, tanpa komentar
--     Rina (anggota 3) untuk Laskar Pelangi (buku 1): nilai 4, komentar 'Bagus'
--     Sari (anggota 1) untuk Sapiens (buku 7): nilai 3, tanpa komentar


-- [3] buku yang punya ulasan: judul, rata-rata nilai dibulatkan 1 angka desimal, jumlah ulasan;
--     urut rata-rata tertinggi
