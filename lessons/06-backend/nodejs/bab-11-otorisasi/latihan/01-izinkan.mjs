/*
  Node.js Bab 11 · Level 1: Middleware izinkan

  Export izinkan(...peran) yang mengembalikan middleware: req.pengguna tidak ada → 401 {
  "error": "Belum login" }; perannya tidak termasuk → 403 { "error": "Tidak punya akses" };
  selain itu next(). Uji memasang middleware ini di app kecil yang mengisi req.pengguna dari
  header x-uji-peran.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-11-otorisasi/latihan/01-izinkan.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

export function izinkan(...peranBoleh) {
}
