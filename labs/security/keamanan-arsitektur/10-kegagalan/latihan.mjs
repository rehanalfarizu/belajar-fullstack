// Bab 10 · Bertahan saat bagian lain gagal

// operation(signal) mengembalikan Promise.
export async function withTimeout(operation, ms) {
  // TODO 1: kalau lebih lama dari ms, lempar Error dengan code "TIMEOUT".
  // TODO 2: beri tahu operation lewat signal supaya pekerjaannya berhenti.
  // TODO 3: hapus timer setelah selesai, baik berhasil maupun gagal.
  throw new Error("Isi fungsi withTimeout.");
}

// attempts adalah jumlah percobaan total, termasuk percobaan pertama.
// wait(ms) mengembalikan Promise. isTemporary(error) mengembalikan true atau false.
export async function retry(operation, { attempts, wait, isTemporary }) {
  // TODO 4: kembalikan hasil begitu berhasil.
  // TODO 5: langsung lempar galat kalau tidak sementara atau percobaan sudah habis.
  // TODO 6: tunggu 100, 200, 400 ms, dan seterusnya di antara percobaan.
  throw new Error("Isi fungsi retry.");
}
