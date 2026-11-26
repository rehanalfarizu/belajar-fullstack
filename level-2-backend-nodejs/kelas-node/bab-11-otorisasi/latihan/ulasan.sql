-- Tabel ulasan dari bab 8 Level 3. Uji menjalankan file ini sebelum mulai.
CREATE TABLE ulasan (
  id SERIAL PRIMARY KEY,
  anggota_id INTEGER NOT NULL REFERENCES anggota(id),
  buku_id INTEGER NOT NULL REFERENCES buku(id),
  nilai INTEGER NOT NULL CHECK (nilai BETWEEN 1 AND 5),
  komentar TEXT,
  dibuat TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (anggota_id, buku_id)
);

INSERT INTO ulasan (anggota_id, buku_id, nilai, komentar) VALUES
  (1, 1, 5, 'Mengharukan'),
  (2, 3, 4, NULL);
