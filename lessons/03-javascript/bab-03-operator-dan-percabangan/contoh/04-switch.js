function labelKategori(kode) {
  switch (kode) {
    case "F":
      return "Fiksi";
    case "N":
      return "Nonfiksi";
    case "R":
      return "Referensi (baca di tempat)";
    default:
      return "Kategori tidak dikenal";
  }
}

console.log(labelKategori("F"));
console.log(labelKategori("R"));
console.log(labelKategori("X"));
