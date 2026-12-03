/*
  React Bab 11 · Level 2: Hitung hanya kalau perlu

  Ringkasan({ buku, hitung }): hitung(buku) adalah fungsi mahal yang mengembalikan angka.
  Tampilkan Skor koleksi: <hasil> dan sebuah input Catatan yang state-nya ada di komponen ini.
  Mengetik di catatan tidak boleh memanggil hitung lagi; hitung hanya dipanggil ulang kalau
  buku (array) berganti. Tambahkan juga komponen anak TombolSegarkan yang dibungkus memo dan
  menerima onSegarkan; uji menghitung berapa kali ia dirender lewat props catat, dan mengetik
  di catatan tidak boleh membuatnya render ulang. onSegarkan memanggil props onSegarkan milik
  Ringkasan.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-11-performa-dan-keamanan/latihan/02-ringkasan.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { memo, useCallback, useMemo, useState } from "react";

export const TombolSegarkan = memo(function TombolSegarkan({ onSegarkan, catat = () => {} }) {
  catat();
  return <button onClick={onSegarkan}>Segarkan</button>;
});

export default function Ringkasan({ buku, hitung, onSegarkan = () => {}, catat }) {
  const [catatan, setCatatan] = useState("");
  const skor = hitung(buku);
  return (
    <div>
      <p>Skor koleksi: {skor}</p>
      <label htmlFor="catatan">Catatan</label>
      <input id="catatan" value={catatan} onChange={(e) => setCatatan(e.target.value)} />
      <TombolSegarkan onSegarkan={() => onSegarkan()} catat={catat} />
    </div>
  );
}
