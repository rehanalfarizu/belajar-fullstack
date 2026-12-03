-- Data latihan perpustakaan. Menjalankan file ini menghapus dan membuat ulang semua tabel.
-- Cara pakai (dari folder lessons/06-backend/nodejs):  psql "$DATABASE_URL" -f data/perpustakaan.sql

DROP TABLE IF EXISTS ulasan, pengguna, peminjaman, buku, anggota, petugas CASCADE;

CREATE TABLE anggota (
  id SERIAL PRIMARY KEY,
  nama TEXT NOT NULL,
  nim TEXT NOT NULL UNIQUE,
  prodi TEXT NOT NULL
);

CREATE TABLE buku (
  id SERIAL PRIMARY KEY,
  judul TEXT NOT NULL,
  penulis TEXT NOT NULL,
  kategori TEXT NOT NULL CHECK (kategori IN ('fiksi', 'nonfiksi', 'teknologi')),
  tahun INTEGER,
  stok INTEGER NOT NULL CHECK (stok >= 0)
);

CREATE TABLE peminjaman (
  id SERIAL PRIMARY KEY,
  anggota_id INTEGER NOT NULL REFERENCES anggota(id),
  buku_id INTEGER NOT NULL REFERENCES buku(id),
  tanggal_pinjam DATE NOT NULL,
  jatuh_tempo DATE NOT NULL,
  tanggal_kembali DATE
);

-- Akun untuk login (dipakai mulai bab 10). Password tidak disimpan, hanya hash-nya.
-- petugas@perpus.test / petugas123, sari@perpus.test / sari12345, dodi@perpus.test / dodi12345
CREATE TABLE pengguna (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  nama TEXT NOT NULL,
  hash_password TEXT NOT NULL,
  peran TEXT NOT NULL DEFAULT 'anggota' CHECK (peran IN ('anggota', 'petugas')),
  anggota_id INTEGER UNIQUE REFERENCES anggota(id)
);

INSERT INTO anggota (nama, nim, prodi) VALUES
  ('Sari Wulandari', '22.11.0001', 'Informatika'),
  ('Dodi Pratama', '22.11.0002', 'Informatika'),
  ('Rina Kusuma', '22.12.0003', 'Sistem Informasi'),
  ('Budi Santoso', '23.11.0004', 'Informatika'),
  ('Ani Lestari', '23.12.0005', 'Sistem Informasi'),
  ('Eko Saputra', '21.11.0006', 'Teknik Komputer');

INSERT INTO buku (judul, penulis, kategori, tahun, stok) VALUES
  ('Laskar Pelangi', 'Andrea Hirata', 'fiksi', 2005, 3),
  ('Sang Pemimpi', 'Andrea Hirata', 'fiksi', 2006, 0),
  ('Bumi Manusia', 'Pramoedya Ananta Toer', 'fiksi', 1980, 2),
  ('Anak Semua Bangsa', 'Pramoedya Ananta Toer', 'fiksi', 1981, 1),
  ('Ronggeng Dukuh Paruk', 'Ahmad Tohari', 'fiksi', 1982, 1),
  ('Negeri 5 Menara', 'Ahmad Fuadi', 'fiksi', 2009, 0),
  ('Sapiens', 'Yuval Noah Harari', 'nonfiksi', 2011, 2),
  ('Filosofi Teras', 'Henry Manampiring', 'nonfiksi', 2018, 4),
  ('Atomic Habits', 'James Clear', 'nonfiksi', 2018, 3),
  ('Clean Code', 'Robert C. Martin', 'teknologi', 2008, 1),
  ('Eloquent JavaScript', 'Marijn Haverbeke', 'teknologi', 2018, 2),
  ('Basis Data', 'Fathansyah', 'teknologi', 2015, 0);

INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo, tanggal_kembali) VALUES
  (1, 1, '2026-11-02', '2026-11-09', '2026-11-08'),
  (1, 7, '2026-11-10', '2026-11-17', NULL),
  (2, 3, '2026-11-05', '2026-11-12', '2026-11-15'),
  (2, 10, '2026-11-18', '2026-11-25', NULL),
  (3, 8, '2026-11-12', '2026-11-19', '2026-11-19'),
  (3, 1, '2026-11-20', '2026-11-27', NULL),
  (4, 9, '2026-11-01', '2026-11-08', '2026-11-12'),
  (4, 11, '2026-11-21', '2026-11-28', NULL),
  (5, 3, '2026-11-15', '2026-11-22', NULL),
  (1, 9, '2026-10-20', '2026-10-27', '2026-10-27');

INSERT INTO pengguna (email, nama, hash_password, peran, anggota_id) VALUES
  ('petugas@perpus.test', 'Dewi Anggraini', 'a1b2c3d4e5f60718293a4b5c6d7e8f90:baef9a38797014433faf02b9428d4e64dd56ba983e42680784fe0158c0b822b6315c576cdaa8db6e1beea2d26fad556983e0ffb7f95ca39d1dbfe485cb0705c3', 'petugas', NULL),
  ('sari@perpus.test', 'Sari Wulandari', '0f1e2d3c4b5a69788796a5b4c3d2e1f0:458381c259d359f806740cbca1a031079e741cf4695d6f47b25df1702b938829f6cd087a030eb7dae776fcb9279566fac52c296f56cb6815ca43c65169f75436', 'anggota', 1),
  ('dodi@perpus.test', 'Dodi Pratama', '1234567890abcdef1234567890abcdef:a2e54218b91672d412945ff13ace8086b791b7428e25389dc3a467da2e6daa74033357ebc41d189aeea451a05a1c1148f6b6b79539c1f7f92e9d8ce1b38e6fe8', 'anggota', 2);
