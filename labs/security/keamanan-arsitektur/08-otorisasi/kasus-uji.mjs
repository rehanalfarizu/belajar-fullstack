import assert from "node:assert/strict";
import test from "node:test";

const admin = { id: "a", role: "admin" };
const technician = { id: "t", role: "teknisi" };
const nina = { id: "n", role: "pemilik" };
const eka = { id: "e", role: "pemilik" };
const device = { id: "d1", ownerId: "n" };

export function check({ can, readDevice }) {
  const matrix = [
    ["read", { admin: true, technician: true, owner: true, other: false }],
    ["update", { admin: true, technician: false, owner: true, other: false }],
    ["delete", { admin: true, technician: false, owner: false, other: false }],
  ];
  for (const [action, expected] of matrix) {
    test(`tabel akses untuk ${action}`, () => {
      assert.deepEqual({
        admin: can(admin, action, device),
        technician: can(technician, action, device),
        owner: can(nina, action, device),
        other: can(eka, action, device),
      }, expected);
    });
  }
  test("belum masuk selalu ditolak", () => {
    for (const action of ["read", "update", "delete"]) assert.equal(can(null, action, device), false);
  });
  test("aksi yang tidak dikenal ditolak, termasuk untuk admin", () => {
    assert.equal(can(admin, "export", device), false);
    assert.equal(can(nina, undefined, device), false);
  });
  test("pemilik membaca perangkatnya", () => {
    assert.deepEqual(readDevice(nina, "d1", [device]), { status: 200, device });
  });
  test("milik orang lain dan yang tidak ada dijawab sama", () => {
    assert.deepEqual(readDevice(eka, "d1", [device]), { status: 404 });
    assert.deepEqual(readDevice(eka, "d9", [device]), { status: 404 });
  });
  test("belum masuk dijawab 401", () => {
    assert.deepEqual(readDevice(null, "d1", [device]), { status: 401 });
  });
}
