// Uji otomatis. Jangan diubah. Soal ada di 03-ubah.sql.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase, jalankanSql, bacaJawabanSql } from "../../alat/uji-db.mjs";

const jawaban = await bacaJawabanSql(new URL("./03-ubah.sql", import.meta.url));
// Bandingkan nilai saja (nama kolom bebas). Semua nilai diubah ke teks.
const nilai = (rows) => rows.map((r) => Object.values(r).map(String));
const jalan = async (n) => nilai(await jalankanSql(jawaban[n] || "SELECT 1 WHERE false"));
before(siapkanDatabase);
test("berurutan", async () => {
  assert.deepEqual(await jalan(1), [["13", "Refactoring"]]);
  assert.deepEqual(await jalan(2), [["Sang Pemimpi", "3"]]);
  assert.deepEqual(await jalan(3), [["Basis Data"]]);
  assert.deepEqual((await jalan(4)).toSorted(), [["Anak Semua Bangsa", "2"], ["Bumi Manusia", "3"], ["Ronggeng Dukuh Paruk", "2"]]);
  assert.deepEqual(nilai(await jalankanSql("SELECT count(*), sum(stok) FROM buku")), [["12", "27"]]);
});
