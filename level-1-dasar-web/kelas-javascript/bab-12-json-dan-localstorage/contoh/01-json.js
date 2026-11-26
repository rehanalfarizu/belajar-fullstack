const buku = { judul: "Sapiens", stok: 2, tag: ["sejarah", "sains"], dipinjam: null };

const teks = JSON.stringify(buku);
console.log(teks);
console.log(typeof teks);

const kembali = JSON.parse(teks);
console.log(kembali.tag[1]);

console.log(JSON.stringify({ tanggal: new Date(2026, 10, 26), fungsi: () => 1 }));

try {
  JSON.parse("{judul: 'salah'}");
} catch (error) {
  console.log("Gagal:", error.name);
}
