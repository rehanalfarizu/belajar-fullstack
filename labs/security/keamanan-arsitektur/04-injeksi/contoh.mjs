import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec(`
  CREATE TABLE books (title TEXT, secret INTEGER);
  INSERT INTO books VALUES ('Laut', 0), ('Gunung', 0), ('Catatan pribadi', 1);
`);

const input = "x' OR '1'='1";

const unsafeSql = `SELECT title FROM books WHERE title = '${input}'`;
console.log(unsafeSql);
console.log("Digabung :", db.prepare(unsafeSql).all().length, "baris");

const safeSql = "SELECT title FROM books WHERE title = ?";
console.log(safeSql);
console.log("Dipisah  :", db.prepare(safeSql).all(input).length, "baris");
