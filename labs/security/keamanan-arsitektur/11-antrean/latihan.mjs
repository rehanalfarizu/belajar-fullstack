// Bab 11 · Antrean dan pesan ganda

// capacity: jumlah pesan paling banyak yang boleh menunggu.
// handle(message): fungsi async yang mengolah satu pesan.
export function createIngest({ capacity, handle }) {
  const waiting = [];
  const seen = new Set();
  return {
    submit(message) {
      // TODO 1: id yang sudah pernah diterima → "duplikat"
      // TODO 2: antrean penuh → "penuh". Pengirim boleh mencoba lagi nanti.
      // TODO 3: selain itu, simpan → "diterima"
      throw new Error("Isi fungsi submit.");
    },
    async drain() {
      // TODO 4: olah pesan satu per satu sesuai urutan datang.
      // TODO 5: kalau handle gagal, pesan itu tetap di depan antrean, lalu berhenti.
      // TODO 6: kembalikan jumlah pesan yang selesai pada pemanggilan ini.
      throw new Error("Isi fungsi drain.");
    },
    size() {
      return waiting.length;
    },
  };
}
