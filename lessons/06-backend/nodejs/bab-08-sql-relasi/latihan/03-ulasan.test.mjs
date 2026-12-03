// Uji otomatis. Jangan diubah. Soal ada di 03-ulasan.sql.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase, jalankanSql, bacaJawabanSql } from "../../alat/uji-db.mjs";

const jawaban = await bacaJawabanSql(new URL("./03-ulasan.sql", import.meta.url));
// Bandingkan nilai saja (nama kolom bebas). Semua nilai diubah ke teks.
const nilai = (rows) => rows.map((r) => Object.values(r).map(String));
const jalan = async (n) => nilai(await jalankanSql(jawaban[n] || "SELECT 1 WHERE false"));
before(siapkanDatabase);
test("struktur dan aturan", async () => {
  await jalankanSql(jawaban[1]);
  await jalankanSql(jawaban[2]);
  const masuk = (a, b, n) => jalankanSql(`INSERT INTO ulasan (anggota_id, buku_id, nilai) VALUES (${a}, ${b}, ${n})`);
  await assert.rejects(masuk(4, 1, 6), /check/i, "nilai 6 harus ditolak");
  await assert.rejects(masuk(4, 1, 0), /check/i, "nilai 0 harus ditolak");
  await assert.rejects(masuk(1, 1, 4), /unique|duplicate/i, "ulasan kedua untuk buku yang sama harus ditolak");
  await assert.rejects(masuk(99, 1, 4), /foreign key/i, "anggota 99 tidak ada");
  await assert.rejects(masuk(4, 99, 4), /foreign key/i, "buku 99 tidak ada");
  await assert.rejects(jalankanSql("INSERT INTO ulasan (anggota_id, buku_id) VALUES (4, 2)"), /null/i, "nilai wajib");
  const [baris] = await jalankanSql("SELECT dibuat FROM ulasan LIMIT 1");
  assert.ok(baris.dibuat instanceof Date, "kolom dibuat terisi otomatis");
  assert.deepEqual(await jalan(3), [["Laskar Pelangi", "4.5", "2"], ["Bumi Manusia", "4.0", "1"], ["Sapiens", "3.0", "1"]]);
});
