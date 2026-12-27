import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

function sampleDatabase() {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE readings (room TEXT, celsius REAL, at INTEGER);
    INSERT INTO readings VALUES ('kamar', 30, 1), ('dapur', 25, 2), ('ruang o''neil', 27, 3);
    CREATE TABLE users (name TEXT, password TEXT);
    INSERT INTO users VALUES ('admin', 'rahasia-latihan');
  `);
  return db;
}
const rooms = (rows) => rows.map((row) => row.room);

export function check({ findByRoom, listSorted }) {
  test("pencarian biasa tetap bekerja", () => {
    assert.deepEqual(rooms(findByRoom(sampleDatabase(), "kamar")), ["kamar"]);
    assert.deepEqual(rooms(findByRoom(sampleDatabase(), "tidak-ada")), []);
  });
  test("tanda kutip di nama diperlakukan sebagai data", () => {
    assert.deepEqual(rooms(findByRoom(sampleDatabase(), "ruang o'neil")), ["ruang o'neil"]);
  });
  test("masukan tidak bisa mengubah arti pencarian", () => {
    assert.deepEqual(rooms(findByRoom(sampleDatabase(), "x' OR '1'='1")), []);
    assert.deepEqual(rooms(findByRoom(sampleDatabase(), "x' UNION SELECT password, 1 FROM users --")), []);
  });
  test("pengurutan yang diizinkan bekerja", () => {
    assert.deepEqual(rooms(listSorted(sampleDatabase(), "celsius")), ["dapur", "ruang o'neil", "kamar"]);
    assert.deepEqual(rooms(listSorted(sampleDatabase(), "at")), ["kamar", "dapur", "ruang o'neil"]);
  });
  test("kolom di luar daftar ditolak", () => {
    for (const column of ["room", "celsius DESC", "(SELECT password FROM users)", "constructor", undefined]) {
      assert.throws(() => listSorted(sampleDatabase(), column), { message: "SORT_INVALID" }, String(column));
    }
  });
}
