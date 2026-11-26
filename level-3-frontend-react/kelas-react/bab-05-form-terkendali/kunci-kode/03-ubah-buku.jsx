import { useState } from "react";

const keForm = (b) => ({ ...b, tahun: b.tahun ?? "", stok: String(b.stok) });

export default function UbahBuku({ awal, onSimpan = () => {} }) {
  const [data, setData] = useState(() => keForm(awal));
  const [error, setError] = useState("");

  const asli = keForm(awal);
  const berubah = Object.keys(asli).some((k) => String(data[k]) !== String(asli[k]));

  function ubah(e) {
    const { name, value } = e.target;
    setData((lama) => ({ ...lama, [name]: value }));
  }

  function kirim(e) {
    e.preventDefault();
    const stok = Number(data.stok);
    if (data.stok === "" || !Number.isInteger(stok) || stok < 0) {
      setError("Stok harus bilangan bulat ≥ 0");
      return;
    }
    setError("");
    onSimpan({
      judul: data.judul.trim(),
      penulis: data.penulis.trim(),
      kategori: data.kategori,
      tahun: data.tahun === "" ? null : Number(data.tahun),
      stok,
    });
  }

  function batal() {
    setData(keForm(awal));
    setError("");
  }

  return (
    <form onSubmit={kirim} noValidate>
      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={data.judul} onChange={ubah} />
      <label htmlFor="penulis">Penulis</label>
      <input id="penulis" name="penulis" value={data.penulis} onChange={ubah} />
      <label htmlFor="kategori">Kategori</label>
      <select id="kategori" name="kategori" value={data.kategori} onChange={ubah}>
        <option value="fiksi">fiksi</option>
        <option value="nonfiksi">nonfiksi</option>
        <option value="teknologi">teknologi</option>
      </select>
      <label htmlFor="tahun">Tahun</label>
      <input id="tahun" name="tahun" type="number" value={data.tahun} onChange={ubah} />
      <label htmlFor="stok">Stok</label>
      <input id="stok" name="stok" type="number" value={data.stok} onChange={ubah}
        aria-invalid={Boolean(error)} aria-describedby={error ? "stok-error" : undefined} />
      {error && <p id="stok-error">{error}</p>}
      <button type="submit" disabled={!berubah}>
        Simpan
      </button>
      <button type="button" onClick={batal}>
        Batal
      </button>
    </form>
  );
}
