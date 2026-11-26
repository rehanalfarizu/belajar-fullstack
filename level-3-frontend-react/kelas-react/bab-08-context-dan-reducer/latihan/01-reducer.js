/*
  React Bab 8 · Level 1: Reducer daftar pinjam

  Export AWAL ({ buku: [], pesan: "" }) dan fungsi murni keranjangReducer(state, aksi). Aksi:
  { type: "tambah", buku } menambah buku kecuali sudah ada (pesan "<judul> sudah ada di
  daftar"), stoknya 0 ("<judul> sedang habis"), atau daftar sudah 3 ("Daftar penuh (maksimal 3
  buku)"); kalau ditolak, buku tidak berubah dan pesan diisi; kalau berhasil, pesan
  dikosongkan. { type: "hapus", id } dan { type: "kosongkan" }. Aksi lain melempar error.
  State lama tidak boleh diubah.

  Uji dari folder kelas-react:
    npm run uji -- bab-08-context-dan-reducer/latihan/01-reducer.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

export const AWAL = { buku: [], pesan: "" };

export function keranjangReducer(state, aksi) {
  return state;
}
