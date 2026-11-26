// Uji otomatis. Jangan diubah. Soal ada di 02-laporan.sql.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { siapkanDatabase, jalankanSql, bacaJawabanSql } from "../../alat/uji-db.mjs";

const jawaban = await bacaJawabanSql(new URL("./02-laporan.sql", import.meta.url));
// Bandingkan nilai saja (nama kolom bebas). Semua nilai diubah ke teks.
const nilai = (rows) => rows.map((r) => Object.values(r).map(String));
const jalan = async (n) => nilai(await jalankanSql(jawaban[n] || "SELECT 1 WHERE false"));
before(siapkanDatabase);
test("[1] terlambat", async () => assert.deepEqual(await jalan(1), [["Budi Santoso", "Atomic Habits", "4"], ["Dodi Pratama", "Bumi Manusia", "3"]]));
test("[2] lewat jatuh tempo", async () => assert.deepEqual(await jalan(2), [["Sari Wulandari", "Sapiens", "7"], ["Ani Lestari", "Bumi Manusia", "2"]]));
test("[3] belum pernah", async () => assert.deepEqual(await jalan(3), [["Eko Saputra"]]));
test("[4] per prodi", async () => assert.deepEqual(await jalan(4), [["Informatika", "3", "7"], ["Sistem Informasi", "2", "3"], ["Teknik Komputer", "1", "0"]]));
