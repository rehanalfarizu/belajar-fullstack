// Tandai array, tiap objek, properti, dan kriteria pencarian. Apa bedanya hasil ditemukan dengan data yang tidak ada?
const books = [{ title: "Laut", stock: 0 }, { title: "Bumi", stock: 2 }];
const result = books.find((book) => book.title === "Laut");
console.log(result?.stock ?? null);
