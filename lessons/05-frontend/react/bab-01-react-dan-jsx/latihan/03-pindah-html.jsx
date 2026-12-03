/*
  React Bab 1 · Level 3: Pindahkan HTML ke JSX

  File ini berisi HTML form pinjam dari Kelas HTML yang ditempel apa adanya ke dalam return,
  sehingga error. Perbaiki semua bagian yang bukan JSX sah, tanpa mengubah isinya: label harus
  tetap terhubung ke inputnya, gambar tetap punya alt, gaya peringatan tetap berwarna merah
  tua (darkred), dan tombol tetap bertipe submit. Cari sendiri ada berapa kesalahan sebelum
  memperbaikinya.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-01-react-dan-jsx/latihan/03-pindah-html.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

// @sengaja-rusak: file ini memang belum sah sampai kamu perbaiki.
export default function FormPinjam() {
  return (
    <h2 class="judul">Form Pinjam</h2>
    <form>
      <label for="nim">NIM</label>
      <input id="nim" name="nim" required>
      <label for="tgl">Tanggal ambil</label>
      <input id="tgl" type="date" name="tanggal">
      <img src="/ikon-kalender.png" alt="Ikon kalender" width="24">
      <p style="color: darkred; font-size: 14px">Maksimal 3 buku.</p>
      <!-- tombol kirim -->
      <button type="submit" class="tombol">Ajukan</button>
    </form>
  );
}
