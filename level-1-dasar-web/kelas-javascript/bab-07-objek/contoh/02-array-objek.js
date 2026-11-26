const katalog = [
  { judul: "Laskar Pelangi", kategori: "fiksi", stok: 3 },
  { judul: "Sapiens", kategori: "nonfiksi", stok: 0 },
  { judul: "Bumi Manusia", kategori: "fiksi", stok: 1 },
];

const tersedia = katalog.filter((b) => b.stok > 0);
console.log(tersedia.map((b) => b.judul));

const totalStok = katalog.reduce((jumlah, b) => jumlah + b.stok, 0);
console.log("Total stok:", totalStok);

const dicari = katalog.find((b) => b.judul === "Sapiens");
console.log(dicari);
