// API palsu untuk contoh: meniru fetch ke server dengan jeda, tanpa perlu menyalakan backend.
import { BUKU } from "./buku.js";

const tunggu = (ms) => new Promise((selesai) => setTimeout(selesai, ms));

export async function ambilBuku({ gagal = false } = {}) {
  await tunggu(300);
  if (gagal) throw new Error("Server tidak bisa dihubungi");
  return BUKU;
}

export async function cariBuku(kata, { signal } = {}) {
  await tunggu(kata.length === 1 ? 600 : 200);   // kata pendek sengaja lebih lambat
  signal?.throwIfAborted();
  return BUKU.filter((b) => b.judul.toLowerCase().includes(kata.toLowerCase()));
}
