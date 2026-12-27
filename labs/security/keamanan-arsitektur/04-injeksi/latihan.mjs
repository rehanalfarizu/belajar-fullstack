// Bab 04 · Memisahkan perintah SQL dari data
// db adalah DatabaseSync dari node:sqlite.
// Tabel: readings(room TEXT, celsius REAL, at INTEGER)

export function findByRoom(db, room) {
  // TODO 1: baris di bawah rentan. Ganti nilai room dengan tanda tanya (?)
  //         dan kirim nilainya lewat .all(...).
  return db.prepare(`SELECT room, celsius FROM readings WHERE room = '${room}'`).all();
}

export function listSorted(db, column) {
  // TODO 2: nama kolom tidak bisa diganti tanda tanya. Terima hanya "celsius" dan "at".
  //         Untuk nilai lain, lempar new Error("SORT_INVALID").
  return db.prepare(`SELECT room, celsius FROM readings ORDER BY ${column}`).all();
}
