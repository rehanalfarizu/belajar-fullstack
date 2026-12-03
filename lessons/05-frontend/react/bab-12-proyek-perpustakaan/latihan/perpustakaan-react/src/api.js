// SEMUA komunikasi dengan server ada di file ini, dan hanya di sini.
// Spesifikasi setiap fungsi ada di materi bab 12, tahap 1.

export async function minta(path, opsi = {}) {
  // TODO: fetch("/api" + path, ...), kirim body sebagai JSON, lempar Error kalau !respons.ok
}

export const daftarBuku = (query = {}) => {};
export const detailBuku = (id) => {};
export const masuk = (email, password) => {};
export const keluar = () => {};
export const saya = () => {};
export const pinjam = (data) => {};
export const daftarPeminjaman = (status) => {};
export const kembalikan = (id) => {};
export const ringkasan = () => {};
