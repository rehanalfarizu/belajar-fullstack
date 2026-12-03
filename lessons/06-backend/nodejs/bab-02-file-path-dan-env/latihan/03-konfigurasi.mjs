/*
  Node.js Bab 2 · Level 3: Konfigurasi yang divalidasi

  Export bacaKonfigurasi(env) yang menerima objek seperti process.env dan mengembalikan {
  port, databaseUrl, jwtSecret, mode }. Aturan: PORT bawaan 3000, harus bilangan bulat
  1–65535; DATABASE_URL wajib dan diawali postgres://; JWT_SECRET wajib, minimal 16 karakter;
  NODE_ENV bawaan "development". Kalau ada yang salah, lempar satu Error yang pesannya
  menyebut semua nama variabel yang salah (supaya tidak perlu bolak-balik memperbaiki satu per
  satu).

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-02-file-path-dan-env/latihan/03-konfigurasi.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

export function bacaKonfigurasi(env) {
}
