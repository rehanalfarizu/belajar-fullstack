-- Peminjaman beserta nama anggota dan judul buku
SELECT p.id, a.nama, b.judul, p.tanggal_pinjam
FROM peminjaman p
JOIN anggota a ON a.id = p.anggota_id
JOIN buku b ON b.id = p.buku_id
ORDER BY p.tanggal_pinjam
LIMIT 4;

-- JOIN biasa: anggota tanpa peminjaman tidak muncul
SELECT a.nama, count(*) AS kali
FROM anggota a
JOIN peminjaman p ON p.anggota_id = a.id
GROUP BY a.nama
ORDER BY a.nama;

-- LEFT JOIN: semua anggota tetap muncul
SELECT a.nama, count(p.id) AS kali
FROM anggota a
LEFT JOIN peminjaman p ON p.anggota_id = a.id
GROUP BY a.nama
ORDER BY a.nama;
