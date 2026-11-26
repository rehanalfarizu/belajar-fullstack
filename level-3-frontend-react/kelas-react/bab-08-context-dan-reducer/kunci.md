# Kunci Bab 8. State Bersama: Context dan Reducer

[Kembali ke materi](materi.md)

## Pemanasan

Tanpa context, `pengguna`, `masuk`, dan `keluar` disimpan di `Aplikasi`, lalu dioper sebagai props ke
`Kepala` dan ke `HalamanMasuk` (lewat `main`). Di contoh kecil ini masih wajar. Di aplikasi sungguhan,
komponen yang butuh data pengguna bisa berada lima tingkat di bawah, dan setiap tingkat di antaranya harus
menerima dan meneruskan props yang tidak dipakainya.

## Level 1

Lihat [`kunci-kode/01-reducer.js`](kunci-kode/01-reducer.js). Urutan pemeriksaan penting: "sudah ada" diperiksa
sebelum "penuh", supaya pesan yang muncul paling tepat. `Object.freeze` di uji memastikan reducer tidak
mengubah state lama: di mode ketat, mengubah objek beku melempar error.

Reducer ini fungsi JavaScript biasa, diuji tanpa merender apa pun. Semua aturan daftar pinjam ada di sini,
bukan tersebar di tombol-tombol.

## Level 2

Lihat [`kunci-kode/02-tema.jsx`](kunci-kode/02-tema.jsx). Dengan `data-tema`, CSS bisa memakai
`[data-tema="gelap"] { --latar: #111; }` dan variabel CSS dari Kelas CSS bab 13.

## Level 3

Lihat [`kunci-kode/03-keranjang.jsx`](kunci-kode/03-keranjang.jsx). Context menyediakan state **dan**
fungsi-fungsi yang menyembunyikan `dispatch`. Komponen tidak perlu tahu bentuk aksinya, cukup memanggil
`tambah(buku)`.

Proyek bab 12 memakai pola ini untuk daftar pinjam dan untuk pengguna yang sedang login.
