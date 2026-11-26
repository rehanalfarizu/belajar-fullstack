import { useState } from "react";

const KOSONG = { nama: "", nim: "", jumlah: "1" };

export function validasi(data) {
  const error = {};
  if (data.nama.trim().length < 3) error.nama = "Nama minimal 3 huruf";
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(data.nim)) error.nim = "Format NIM: 22.11.0001";
  return error;
}

export default function FormPinjam() {
  const [data, setData] = useState(KOSONG);
  const [error, setError] = useState({});
  const [terkirim, setTerkirim] = useState(null);

  function ubah(e) {
    const { name, value } = e.target;
    setData((lama) => ({ ...lama, [name]: value }));     // satu fungsi untuk semua input
  }

  function kirim(e) {
    e.preventDefault();                                  // jangan muat ulang halaman
    const hasil = validasi(data);
    setError(hasil);
    if (Object.keys(hasil).length > 0) return;
    setTerkirim({ ...data, jumlah: Number(data.jumlah) });
    setData(KOSONG);
  }

  return (
    <form onSubmit={kirim} noValidate>
      <label htmlFor="nama">Nama</label>
      <input id="nama" name="nama" value={data.nama} onChange={ubah}
        aria-invalid={Boolean(error.nama)} aria-describedby="nama-error" />
      {error.nama && <p id="nama-error">{error.nama}</p>}

      <label htmlFor="nim">NIM</label>
      <input id="nim" name="nim" value={data.nim} onChange={ubah}
        aria-invalid={Boolean(error.nim)} aria-describedby="nim-error" />
      {error.nim && <p id="nim-error">{error.nim}</p>}

      <label htmlFor="jumlah">Jumlah buku</label>
      <select id="jumlah" name="jumlah" value={data.jumlah} onChange={ubah}>
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>

      <button type="submit">Ajukan</button>
      {terkirim && <p role="status">Diajukan: {terkirim.nama} ({terkirim.nim}), {terkirim.jumlah} buku</p>}
    </form>
  );
}
