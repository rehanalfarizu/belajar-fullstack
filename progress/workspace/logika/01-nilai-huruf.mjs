// SOAL 01 — Nilai Huruf
// Baca: labs/programming/logika/soal/01-nilai-huruf.md
//
// Langkah dalam bahasa Indonesia (isi SEBELUM menulis kode):
// 1.
// 2.
// 3.
//
// Tebakanku untuk kasus tepi:
// -

export function nilaiHuruf(skor) {
  // TODO: tulis kodemu di sini
  if (typeof skor !== 'number' || Number.isNaN(skor)) {
  throw new TypeError('Skor harus berupa angka');
  }
  if (skor < 0 || skor > 100) {
  throw new RangeError('Skor harus antara 0 dan 100');
  }
  if (skor >= 85) {
    return 'A';
  } else if (skor >= 70) {
    return 'B';
  } else if (skor >= 55) {
    return 'C';
  } else if (skor >= 40) {
    return 'D';
  } else {
    return 'E';
    
  }
}
