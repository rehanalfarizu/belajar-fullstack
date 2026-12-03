import { useState } from "react";

export default function DaftarPinjam() {
  const [daftar, setDaftar] = useState(["Laskar Pelangi"]);
  const [anggota, setAnggota] = useState({ nama: "Sari", poin: 10 });

  function tambah(judul) {
    setDaftar([...daftar, judul]);                     // array baru, bukan push
  }

  function hapus(judul) {
    setDaftar(daftar.filter((j) => j !== judul));      // array baru, bukan splice
  }

  function tambahPoin() {
    setAnggota({ ...anggota, poin: anggota.poin + 5 }); // objek baru, bukan anggota.poin += 5
  }

  return (
    <div>
      <p>
        {anggota.nama}: {anggota.poin} poin <button onClick={tambahPoin}>+5 poin</button>
      </p>
      <button onClick={() => tambah("Sapiens")}>Pinjam Sapiens</button>
      <ul>
        {daftar.map((judul) => (
          <li key={judul}>
            {judul} <button onClick={() => hapus(judul)}>Batal</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
