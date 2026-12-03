SELECT count(*) AS jumlah_judul, sum(stok) AS total_stok FROM buku;

SELECT kategori, count(*) AS jumlah, min(tahun) AS tertua, max(tahun) AS terbaru
FROM buku
GROUP BY kategori
ORDER BY kategori;
