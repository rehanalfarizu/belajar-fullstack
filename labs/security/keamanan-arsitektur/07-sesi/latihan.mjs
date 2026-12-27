// Bab 07 · Sesi masuk dan pembatasan percobaan
import { randomBytes } from "node:crypto";

// now() mengembalikan waktu dalam milidetik. ttlMs adalah umur sesi.
export function createSessions({ now, ttlMs }) {
  const sessions = new Map();
  return {
    create(userId) {
      // TODO 1: buat token dari 32 byte acak dalam bentuk hex.
      // TODO 2: simpan userId dan waktu kedaluwarsa, lalu kembalikan token.
      throw new Error("Isi fungsi create.");
    },
    read(token) {
      // TODO 3: kembalikan userId, atau null kalau token tidak dikenal.
      // TODO 4: tepat saat umurnya habis, hapus sesi dan kembalikan null.
      throw new Error("Isi fungsi read.");
    },
    revoke(token) {
      // TODO 5: hapus sesi ini saja.
      throw new Error("Isi fungsi revoke.");
    },
  };
}

// Setelah max kegagalan dalam windowMs, key diblokir sampai jendelanya habis.
export function createLoginLimiter({ now, max, windowMs }) {
  const failures = new Map();
  return {
    isBlocked(key) {
      // TODO 6: jendela dihitung sejak kegagalan pertama.
      throw new Error("Isi fungsi isBlocked.");
    },
    fail(key) {
      // TODO 7: tambah hitungan. Mulai jendela baru kalau jendela lama sudah habis.
      throw new Error("Isi fungsi fail.");
    },
    succeed(key) {
      // TODO 8: hapus hitungan setelah berhasil masuk.
      throw new Error("Isi fungsi succeed.");
    },
  };
}
