const asli = { nama: "Sari", stok: 0 };

const namaKedua = asli;          // bukan salinan
const salinan = { ...asli };     // salinan

namaKedua.stok = 5;
console.log(asli.stok, salinan.stok);

// nilai 0 berbeda dengan properti yang tidak ada
console.log(salinan.stok, salinan.harga);
console.log(salinan.stok ?? "belum diisi", salinan.harga ?? "belum diisi");

// nama properti yang tersimpan di variabel
const kolom = "nama";
console.log(salinan[kolom], salinan.kolom);
