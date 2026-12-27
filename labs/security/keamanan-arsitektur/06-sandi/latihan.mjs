// Bab 06 · Menyimpan kata sandi
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const KEY_LENGTH = 32;
const OPTIONS = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

// Hasilnya teks "scrypt:SALT:HASH". SALT dan HASH ditulis dalam hex.
export async function hashPassword(password) {
  // TODO 1: buat salt acak 16 byte dengan randomBytes.
  // TODO 2: hitung hash dengan await derive(password, salt, KEY_LENGTH, OPTIONS).
  // TODO 3: gabungkan menjadi teks. Pakai .toString("hex").
  throw new Error("Isi fungsi hashPassword.");
}

export async function verifyPassword(password, stored) {
  // TODO 4: pecah stored dengan split(":"). Kalau bentuknya salah, kembalikan false.
  // TODO 5: hitung ulang hash memakai salt yang tersimpan.
  // TODO 6: bandingkan dengan timingSafeEqual. Panjang kedua Buffer harus sama.
  throw new Error("Isi fungsi verifyPassword.");
}
