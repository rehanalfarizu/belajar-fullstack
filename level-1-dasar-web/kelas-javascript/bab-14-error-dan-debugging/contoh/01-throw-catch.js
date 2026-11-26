function pinjamBuku(stok, jumlah) {
  if (!Number.isInteger(jumlah) || jumlah < 1) {
    throw new Error("Jumlah harus bilangan bulat positif");
  }
  if (jumlah > stok) {
    throw new Error(`Stok hanya ${stok}, tidak bisa meminjam ${jumlah}`);
  }
  return stok - jumlah;
}

for (const jumlah of [2, 5, -1]) {
  try {
    const sisa = pinjamBuku(3, jumlah);
    console.log(`Pinjam ${jumlah}: sisa ${sisa}`);
  } catch (error) {
    console.log(`Pinjam ${jumlah}: GAGAL - ${error.message}`);
  } finally {
    console.log("  (selesai memproses)");
  }
}
