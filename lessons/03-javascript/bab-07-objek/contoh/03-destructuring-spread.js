const anggota = { nama: "Sari", nim: "22.11.4567", prodi: "Informatika" };

// destructuring: ambil beberapa properti sekaligus ke variabel
const { nama, prodi } = anggota;
console.log(nama, prodi);

// spread: salin lalu ubah, objek asli tetap
const pindah = { ...anggota, prodi: "Sistem Informasi" };
console.log(anggota.prodi, "->", pindah.prodi);

// dari objek ke daftar
console.log(Object.keys(anggota));
console.log(Object.entries(anggota));
