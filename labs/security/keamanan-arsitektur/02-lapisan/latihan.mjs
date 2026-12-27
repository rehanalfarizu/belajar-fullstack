// Bab 02 · Memisahkan aturan dari penyimpanan

// store punya dua fungsi: save(reading) dan findLatest(room).
// now() mengembalikan waktu sekarang dalam milidetik.
export function createReadingService({ store, now }) {
  return {
    record(room, celsius) {
      // TODO 1: di luar -40 sampai 85, kembalikan { ok: false, error: "OUT_OF_RANGE" }.
      // TODO 2: simpan { room, celsius, at } lewat store. Isi at dengan now().
      // TODO 3: kembalikan { ok: true, status }. Status "panas" kalau lebih dari 30,
      //         selain itu "normal".
      throw new Error("Isi fungsi record.");
    },
    latest(room) {
      // TODO 4: ambil lewat store. Kalau tidak ada, kembalikan null.
      throw new Error("Isi fungsi latest.");
    },
  };
}
