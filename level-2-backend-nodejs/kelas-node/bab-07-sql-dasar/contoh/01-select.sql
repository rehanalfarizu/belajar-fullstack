-- Semua kolom, semua baris
SELECT * FROM buku LIMIT 3;

-- Kolom tertentu, disaring, diurutkan
SELECT judul, tahun FROM buku
WHERE kategori = 'fiksi' AND stok > 0
ORDER BY tahun DESC;

-- Pencarian teks tanpa beda huruf besar
SELECT judul, penulis FROM buku WHERE penulis ILIKE '%hirata%';

-- Halaman 2 jika satu halaman berisi 4 judul
SELECT id, judul FROM buku ORDER BY judul LIMIT 4 OFFSET 4;
