const login = { user: "nina", password: "kuda-biru-7" };

console.log("Buruk:", JSON.stringify(login));

const { password, ...safe } = login;
console.log("Aman :", JSON.stringify(safe));

try {
  JSON.parse("{rusak");
} catch (error) {
  console.log("Untuk log     :", error.name);
  console.log("Untuk pengguna: Data tidak bisa dibaca. Kode: r-17");
}
