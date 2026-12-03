/*
  React Bab 11 · Level 1: Komentar yang aman

  Komentar({ nama, teks, situs }) merender <article> berisi <h3> nama, <p> teks (sebagai teks
  biasa, tidak pernah HTML), dan tautan Situs <nama> ke situs hanya kalau situs diawali
  https:// atau http:// (tanpa beda huruf besar), dengan rel="noopener noreferrer" dan
  target="_blank". Selain itu tidak ada tautan.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-11-performa-dan-keamanan/latihan/01-komentar.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

export default function Komentar({ nama, teks, situs }) {
  return null;
}
