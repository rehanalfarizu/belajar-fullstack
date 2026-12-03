/*
  React Bab 2 · Level 1: Komponen Lencana

  Export komponen Lencana({ stok }) (named export) yang merender <span>: kalau stok lebih dari
  0, teks Tersedia (3) dan className="lencana tersedia"; kalau 0 atau tidak diberikan, teks
  Habis dan className="lencana habis". export default sudah berisi contoh pemakaian untuk
  galeri.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-02-komponen-dan-props/latihan/01-lencana.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

export function Lencana({ stok }) {
  return null;
}

export default function Contoh() {
  return (
    <p>
      <Lencana stok={3} /> <Lencana stok={0} /> <Lencana />
    </p>
  );
}
