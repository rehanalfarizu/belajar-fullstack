INSERT INTO buku (judul, penulis, kategori, tahun, stok)
VALUES ('Laut Bercerita', 'Leila S. Chudori', 'fiksi', 2017, 2)
RETURNING id, judul;

UPDATE buku SET stok = stok + 1 WHERE judul = 'Sang Pemimpi' RETURNING judul, stok;

DELETE FROM buku WHERE judul = 'Laut Bercerita' RETURNING id;

-- Aturan tabel menolak data yang salah
INSERT INTO buku (judul, penulis, kategori, stok) VALUES ('Coba', 'Saya', 'komik', 1);
UPDATE buku SET stok = -1 WHERE id = 1;
