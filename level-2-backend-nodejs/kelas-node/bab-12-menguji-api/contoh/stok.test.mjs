import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { kurangiStok } from "./stok.mjs";

describe("kurangiStok", () => {
  const buku = { id: 1, judul: "Sapiens", stok: 3 };

  it("mengurangi stok", () => {
    assert.deepEqual(kurangiStok(buku, 2), { id: 1, judul: "Sapiens", stok: 1 });
  });

  it("tidak mengubah objek asli", () => {
    kurangiStok(buku, 1);
    assert.equal(buku.stok, 3);
  });

  it("boleh sampai habis", () => {
    assert.equal(kurangiStok(buku, 3).stok, 0);
  });

  it("menolak jumlah lebih dari stok", () => {
    assert.throws(() => kurangiStok(buku, 4), /Stok tidak cukup/);
  });

  it("menolak jumlah tidak sah", () => {
    for (const salah of [0, -1, 1.5, "2"]) {
      assert.throws(() => kurangiStok(buku, salah), RangeError, `jumlah ${salah}`);
    }
  });
});
