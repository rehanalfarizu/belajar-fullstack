// Uji otomatis. Jangan diubah. Soal ada di 02-agregat.sql.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase, jalankanSql, bacaJawabanSql } from "../../alat/uji-db.mjs";

const jawaban = await bacaJawabanSql(new URL("./02-agregat.sql", import.meta.url));
// Bandingkan nilai saja (nama kolom bebas). Semua nilai diubah ke teks.
const nilai = (rows) => rows.map((r) => Object.values(r).map(String));
const jalan = async (n) => nilai(await jalankanSql(jawaban[n] || "SELECT 1 WHERE false"));
before(siapkanDatabase);
test("[1] total", async () => assert.deepEqual(await jalan(1), [["12", "19"]]));
test("[2] per kategori", async () => assert.deepEqual(await jalan(2), [["fiksi", "6", "7"], ["nonfiksi", "3", "9"], ["teknologi", "3", "3"]]));
test("[3] rentang tahun", async () => assert.deepEqual(await jalan(3), [["1980", "2018"]]));
test("[4] halaman 2", async () => assert.deepEqual((await jalan(4)).flat(), ["Eloquent JavaScript", "Filosofi Teras", "Laskar Pelangi", "Negeri 5 Menara", "Ronggeng Dukuh Paruk"]));
