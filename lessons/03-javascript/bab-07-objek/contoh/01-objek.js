const buku = {
  judul: "Laskar Pelangi",
  penulis: "Andrea Hirata",
  tahun: 2005,
  tersedia: true,
};

console.log(buku.judul);
console.log(buku["penulis"]);
console.log(buku.isbn);         // properti yang tidak ada

buku.stok = 3;                  // tambah properti
buku.tersedia = false;          // ubah properti
console.log(buku);
