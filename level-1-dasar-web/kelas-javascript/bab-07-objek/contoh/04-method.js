const keranjang = {
  isi: [],
  tambah(judul) {
    this.isi.push(judul);
  },
  jumlah() {
    return this.isi.length;
  },
};

keranjang.tambah("Laskar Pelangi");
keranjang.tambah("Sapiens");
console.log(keranjang.jumlah(), keranjang.isi);
