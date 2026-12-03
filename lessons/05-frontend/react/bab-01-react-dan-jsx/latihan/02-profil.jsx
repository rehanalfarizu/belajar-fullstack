/*
  React Bab 1 · Level 2: Profil dengan perhitungan

  Dari objek mahasiswa, tampilkan: heading berisi nama dalam huruf besar; paragraf Semester 7
  · Informatika; paragraf Lulus tahun 2027 (hitung dari angkatan + 4, bukan diketik); paragraf
  Status: aktif kalau aktif bernilai true, Status: cuti kalau false; dan paragraf Keahlian:
  HTML, CSS, JavaScript (gabungkan array dengan join).

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-01-react-dan-jsx/latihan/02-profil.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

const mahasiswa = {
  nama: "Rehan Alfarizi",
  semester: 7,
  prodi: "Informatika",
  angkatan: 2023,
  aktif: true,
  keahlian: ["HTML", "CSS", "JavaScript"],
};

export default function Profil() {
  return null;
}
