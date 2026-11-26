-- Menunjuk anggota yang tidak ada
INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo)
VALUES (99, 1, '2026-11-24', '2026-12-01');

-- Menghapus buku yang masih dirujuk peminjaman
DELETE FROM buku WHERE id = 1;
