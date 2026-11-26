// Uji otomatis. Jangan diubah. Soal ada di 01-select.sql.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase, jalankanSql, bacaJawabanSql } from "../../alat/uji-db.mjs";

const jawaban = await bacaJawabanSql(new URL("./01-select.sql", import.meta.url));
// Bandingkan nilai saja (nama kolom bebas). Semua nilai diubah ke teks.
const nilai = (rows) => rows.map((r) => Object.values(r).map(String));
const jalan = async (n) => nilai(await jalankanSql(jawaban[n] || "SELECT 1 WHERE false"));
before(siapkanDatabase);
test("[1] teknologi", async () => assert.deepEqual(await jalan(1), [["Clean Code", "2008"], ["Basis Data", "2015"], ["Eloquent JavaScript", "2018"]]));
test("[2] stok habis", async () => assert.deepEqual(await jalan(2), [["Basis Data"], ["Negeri 5 Menara"], ["Sang Pemimpi"]]));
test("[3] terbaru", async () => assert.deepEqual(await jalan(3), [["Atomic Habits", "2018"], ["Eloquent JavaScript", "2018"], ["Filosofi Teras", "2018"]]));
test("[4] toer", async () => assert.deepEqual(await jalan(4), [["Anak Semua Bangsa"], ["Bumi Manusia"]]));
