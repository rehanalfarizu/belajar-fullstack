class Buku {
  #stok;                                   // properti privat: hanya bisa diakses di dalam class

  constructor(judul, stok) {
    this.judul = judul;
    this.#stok = stok;
  }

  get tersedia() {
    return this.#stok > 0;
  }

  pinjam() {
    if (!this.tersedia) {
      throw new Error(`${this.judul} sedang habis`);
    }
    this.#stok -= 1;
  }
}

const sapiens = new Buku("Sapiens", 1);
console.log(sapiens.judul, sapiens.tersedia);
sapiens.pinjam();
console.log(sapiens.tersedia);

try {
  sapiens.pinjam();
} catch (error) {
  console.log(error.message);
}

console.log(sapiens.stok);              // undefined: #stok tidak terlihat dari luar
