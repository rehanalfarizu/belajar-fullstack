import assert from "node:assert/strict";
import test from "node:test";

function fakeStore() {
  const saved = [];
  return {
    saved,
    save: (reading) => { saved.push(reading); },
    findLatest: (room) => saved.findLast((reading) => reading.room === room),
  };
}

export function check({ createReadingService }) {
  test("data sah disimpan bersama waktu dari now", () => {
    const store = fakeStore();
    const service = createReadingService({ store, now: () => 1000 });
    assert.deepEqual(service.record("kamar", 30), { ok: true, status: "normal" });
    assert.deepEqual(store.saved, [{ room: "kamar", celsius: 30, at: 1000 }]);
  });
  test("di atas 30 berstatus panas", () => {
    const service = createReadingService({ store: fakeStore(), now: () => 0 });
    assert.deepEqual(service.record("kamar", 31), { ok: true, status: "panas" });
  });
  test("nilai di luar rentang tidak sampai ke penyimpanan", () => {
    const store = fakeStore();
    const service = createReadingService({ store, now: () => 0 });
    assert.deepEqual(service.record("kamar", 86), { ok: false, error: "OUT_OF_RANGE" });
    assert.deepEqual(service.record("kamar", -41), { ok: false, error: "OUT_OF_RANGE" });
    assert.equal(store.saved.length, 0);
  });
  test("batas -40 dan 85 diterima", () => {
    const service = createReadingService({ store: fakeStore(), now: () => 0 });
    assert.equal(service.record("kamar", -40).ok, true);
    assert.equal(service.record("kamar", 85).ok, true);
  });
  test("latest membaca lewat store dan memberi null kalau kosong", () => {
    const store = fakeStore();
    const service = createReadingService({ store, now: () => 5 });
    assert.equal(service.latest("dapur"), null);
    service.record("dapur", 20);
    service.record("dapur", 22);
    assert.deepEqual(service.latest("dapur"), { room: "dapur", celsius: 22, at: 5 });
  });
  test("dua layanan tidak berbagi data", () => {
    const first = createReadingService({ store: fakeStore(), now: () => 0 });
    const second = createReadingService({ store: fakeStore(), now: () => 0 });
    first.record("kamar", 20);
    assert.equal(second.latest("kamar"), null);
  });
}
