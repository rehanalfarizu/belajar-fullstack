export const AWAL = { buku: [], pesan: "" };
export const MAKS = 3;

export function keranjangReducer(state, aksi) {
  switch (aksi.type) {
    case "tambah": {
      const { buku } = aksi;
      if (state.buku.some((b) => b.id === buku.id)) return { ...state, pesan: `${buku.judul} sudah ada di daftar` };
      if (buku.stok === 0) return { ...state, pesan: `${buku.judul} sedang habis` };
      if (state.buku.length >= MAKS) return { ...state, pesan: "Daftar penuh (maksimal 3 buku)" };
      return { buku: [...state.buku, buku], pesan: "" };
    }
    case "hapus":
      return { buku: state.buku.filter((b) => b.id !== aksi.id), pesan: "" };
    case "kosongkan":
      return AWAL;
    default:
      throw new Error(`Aksi tidak dikenal: ${aksi.type}`);
  }
}
