// Bab 12 · Memastikan pesan benar dari perangkat kita
import { createHmac, timingSafeEqual } from "node:crypto";

// Kedua pihak harus menandatangani teks yang sama persis.
function toText({ deviceId, at, nonce, celsius }) {
  return JSON.stringify([deviceId, at, nonce, celsius]);
}

export function signMessage(secret, message) {
  // TODO 1: hitung HMAC SHA-256 dari toText(message). Hasilnya hex.
  throw new Error("Isi fungsi signMessage.");
}

// secrets adalah Map dari deviceId ke kunci rahasianya.
export function createVerifier({ secrets, now, maxAgeMs }) {
  const usedNonces = new Set();
  return {
    // Periksa dengan urutan ini dan kembalikan kesalahan pertama:
    verify(message, signature) {
      // TODO 2: deviceId tidak terdaftar → "perangkat-asing"
      // TODO 3: tanda tangan tidak cocok → "tanda-tangan-salah"
      // TODO 4: selisih at dengan now() lebih dari maxAgeMs, ke belakang atau ke depan → "kedaluwarsa"
      // TODO 5: nonce sudah dipakai perangkat ini → "ulang"
      // TODO 6: catat nonce → "sah"
      throw new Error("Isi fungsi verify.");
    },
  };
}
