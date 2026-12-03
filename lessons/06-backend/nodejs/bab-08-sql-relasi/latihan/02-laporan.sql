-- Node.js Bab 8 · Level 2: Laporan petugas
--
-- Laporan yang benar-benar dipakai petugas perpustakaan. Untuk "hari ini", pakai tanggal tetap
-- DATE '2026-11-24' supaya hasil uji tidak berubah setiap hari. Di aplikasi sungguhan diganti
-- CURRENT_DATE.
--
-- Uji dari folder lessons/06-backend/nodejs:
--   npm run uji -- bab-08-sql-relasi/latihan/02-laporan.test.mjs
--
-- Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).

-- [1] pengembalian yang terlambat: nama, judul, berapa hari terlambat; urut paling lama terlambat


-- [2] per tanggal 2026-11-24, yang belum kembali dan sudah lewat jatuh tempo:
--     nama, judul, berapa hari lewat; urut paling lama


-- [3] nama anggota yang belum pernah meminjam sama sekali


-- [4] per prodi: prodi, jumlah anggota, jumlah peminjaman; urut prodi A-Z
