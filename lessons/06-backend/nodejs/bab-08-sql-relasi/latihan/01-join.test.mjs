// Uji otomatis. Jangan diubah. Soal ada di 01-join.sql.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase, jalankanSql, bacaJawabanSql } from "../../alat/uji-db.mjs";

const jawaban = await bacaJawabanSql(new URL("./01-join.sql", import.meta.url));
// Bandingkan nilai saja (nama kolom bebas). Semua nilai diubah ke teks.
const nilai = (rows) => rows.map((r) => Object.values(r).map(String));
const jalan = async (n) => nilai(await jalankanSql(jawaban[n] || "SELECT 1 WHERE false"));
before(siapkanDatabase);
test("[1] belum kembali", async () => assert.deepEqual(await jalan(1), [
  ["Sari Wulandari", "Sapiens", "2026-11-17"], ["Ani Lestari", "Bumi Manusia", "2026-11-22"],
  ["Dodi Pratama", "Clean Code", "2026-11-25"], ["Rina Kusuma", "Laskar Pelangi", "2026-11-27"], ["Budi Santoso", "Eloquent JavaScript", "2026-11-28"],
]));
test("[2] per anggota", async () => assert.deepEqual(await jalan(2), [
  ["Sari Wulandari", "3"], ["Budi Santoso", "2"], ["Dodi Pratama", "2"], ["Rina Kusuma", "2"], ["Ani Lestari", "1"], ["Eko Saputra", "0"],
]));
test("[3] populer", async () => assert.deepEqual(await jalan(3), [["Atomic Habits", "2"], ["Bumi Manusia", "2"], ["Laskar Pelangi", "2"]]));
