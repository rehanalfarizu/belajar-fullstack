// Alat bantu bersama untuk uji proyek. Jangan diubah.
import { after } from "node:test";
import jwt from "jsonwebtoken";
import { jalankan } from "../../../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../../../alat/uji-db.mjs";
import { buatApp } from "../src/app.mjs";
import { pool } from "../src/bersama/db.mjs";

export { jalankanSql };

// Isi ulang database, nyalakan app di port acak, dan tutup semuanya setelah uji selesai.
export async function siapkanApi() {
  await siapkanDatabase();
  const api = await jalankan(buatApp());
  after(async () => {
    await api.tutup();
    await pool.end();
  });
  return api;
}

export const sebagai = (id, peran, opsi = { expiresIn: "1h" }) => ({
  headers: { cookie: `token=${jwt.sign({ sub: String(id), peran }, process.env.JWT_SECRET, opsi)}` },
});
export const PETUGAS = sebagai(1, "petugas");
export const SARI = sebagai(2, "anggota");
export const DODI = sebagai(3, "anggota");

export const satu = async (sql) => (await jalankanSql(sql))[0];
