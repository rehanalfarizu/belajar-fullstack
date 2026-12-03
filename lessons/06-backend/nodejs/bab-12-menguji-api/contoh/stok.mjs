export function kurangiStok(buku, jumlah) {
  if (!Number.isInteger(jumlah) || jumlah < 1) throw new RangeError("jumlah harus bilangan bulat ≥ 1");
  if (buku.stok < jumlah) throw new Error("Stok tidak cukup");
  return { ...buku, stok: buku.stok - jumlah };
}
