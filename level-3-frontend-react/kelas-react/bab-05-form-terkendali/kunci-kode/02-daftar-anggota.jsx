import { useRef, useState } from "react";

const PRODI = ["Informatika", "Sistem Informasi", "Teknik Komputer"];
const URUTAN = ["nama", "nim", "prodi"];

export function validasi({ nama, nim, prodi }) {
  const error = {};
  if (nama.trim().length < 3) error.nama = "Nama minimal 3 huruf";
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(nim)) error.nim = "Format NIM salah";
  if (!prodi) error.prodi = "Pilih program studi";
  return error;
}

export default function DaftarAnggota({ onDaftar = () => {} }) {
  const [data, setData] = useState({ nama: "", nim: "", prodi: "" });
  const [error, setError] = useState({});
  const form = useRef(null);

  function ubah(e) {
    const { name, value } = e.target;
    setData((lama) => ({ ...lama, [name]: value }));
  }

  function kirim(e) {
    e.preventDefault();
    const hasil = validasi(data);
    setError(hasil);
    const pertama = URUTAN.find((f) => hasil[f]);
    if (pertama) {
      form.current.elements[pertama].focus();
      return;
    }
    onDaftar({ ...data, nama: data.nama.trim() });
  }

  const atribut = (f) => ({
    id: f,
    name: f,
    value: data[f],
    onChange: ubah,
    "aria-invalid": Boolean(error[f]),
    "aria-describedby": error[f] ? `${f}-error` : undefined,
  });

  return (
    <form ref={form} onSubmit={kirim} noValidate>
      <label htmlFor="nama">Nama</label>
      <input {...atribut("nama")} />
      {error.nama && <p id="nama-error">{error.nama}</p>}

      <label htmlFor="nim">NIM</label>
      <input {...atribut("nim")} />
      {error.nim && <p id="nim-error">{error.nim}</p>}

      <label htmlFor="prodi">Program studi</label>
      <select {...atribut("prodi")}>
        <option value="">-- pilih --</option>
        {PRODI.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
      {error.prodi && <p id="prodi-error">{error.prodi}</p>}

      <button type="submit">Daftar</button>
    </form>
  );
}
