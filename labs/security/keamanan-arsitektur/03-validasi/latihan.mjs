// Bab 03 · Memeriksa data di pintu masuk

// text adalah isi permintaan yang masih berupa teks.
export function parseJson(text, maxBytes) {
  // TODO 1: kalau ukurannya lebih dari maxBytes, kembalikan
  //         { ok: false, errors: ["BODY_TOO_LARGE"] }. Ukur dengan Buffer.byteLength.
  // TODO 2: ubah dengan JSON.parse. Kalau gagal, kembalikan
  //         { ok: false, errors: ["JSON_INVALID"] }.
  // TODO 3: kalau berhasil, kembalikan { ok: true, value }.
  throw new Error("Isi fungsi parseJson.");
}

// body adalah hasil JSON yang bentuknya belum bisa dipercaya.
export function parseReading(body) {
  // TODO 4: selain objek biasa, kembalikan { ok: false, errors: ["BODY_INVALID"] }.
  // TODO 5: kumpulkan "ROOM_INVALID" lalu "CELSIUS_INVALID" kalau salah.
  // TODO 6: kalau tidak ada kesalahan, kembalikan { ok: true, value: { room, celsius } }.
  throw new Error("Isi fungsi parseReading.");
}
