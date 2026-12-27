import assert from "node:assert/strict";
import test from "node:test";

export function check({ createIngest }) {
  test("pesan diolah sesuai urutan datang", async () => {
    const handled = [];
    const ingest = createIngest({ capacity: 5, handle: async (message) => { handled.push(message.id); } });
    assert.equal(ingest.submit({ id: "a" }), "diterima");
    assert.equal(ingest.submit({ id: "b" }), "diterima");
    assert.equal(ingest.size(), 2);
    assert.equal(await ingest.drain(), 2);
    assert.deepEqual(handled, ["a", "b"]);
    assert.equal(ingest.size(), 0);
  });
  test("pesan ganda ditolak sebelum dan sesudah diolah", async () => {
    let total = 0;
    const ingest = createIngest({ capacity: 5, handle: async () => { total += 1; } });
    ingest.submit({ id: "a" });
    assert.equal(ingest.submit({ id: "a" }), "duplikat");
    await ingest.drain();
    assert.equal(ingest.submit({ id: "a" }), "duplikat");
    await ingest.drain();
    assert.equal(total, 1);
  });
  test("antrean penuh menolak, lalu pesan yang sama boleh dicoba lagi", async () => {
    const ingest = createIngest({ capacity: 1, handle: async () => {} });
    ingest.submit({ id: "a" });
    assert.equal(ingest.submit({ id: "b" }), "penuh");
    await ingest.drain();
    assert.equal(ingest.submit({ id: "b" }), "diterima");
  });
  test("kegagalan tidak menghilangkan pesan atau urutannya", async () => {
    const handled = [];
    let broken = true;
    const ingest = createIngest({
      capacity: 5,
      handle: async (message) => {
        if (message.id === "b" && broken) throw new Error("database mati");
        handled.push(message.id);
      },
    });
    for (const id of ["a", "b", "c"]) ingest.submit({ id });
    assert.equal(await ingest.drain(), 1);
    assert.equal(ingest.size(), 2);
    broken = false;
    assert.equal(await ingest.drain(), 2);
    assert.deepEqual(handled, ["a", "b", "c"]);
  });
}
