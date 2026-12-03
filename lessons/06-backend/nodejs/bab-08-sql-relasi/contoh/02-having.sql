-- Penulis yang punya lebih dari satu buku
SELECT penulis, count(*) AS jumlah
FROM buku
GROUP BY penulis
HAVING count(*) > 1
ORDER BY penulis;

-- Lama pinjam (hari) untuk yang sudah kembali
SELECT b.judul, p.tanggal_kembali - p.tanggal_pinjam AS lama_hari
FROM peminjaman p
JOIN buku b ON b.id = p.buku_id
WHERE p.tanggal_kembali IS NOT NULL
ORDER BY lama_hari DESC
LIMIT 3;
