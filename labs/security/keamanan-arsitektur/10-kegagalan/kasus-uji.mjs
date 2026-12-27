import assert from "node:assert/strict";
import test from "node:test";

export function check({ withTimeout, retry }) {
  function flaky(failures, error = new Error("sibuk")) {
    const state = { calls: 0, waits: [] };
    return {
      state,
      operation: async () => {
        state.calls += 1;
        if (state.calls <= failures) throw error;
        return "berhasil";
      },
      options: {
        attempts: 4,
        wait: async (ms) => { state.waits.push(ms); },
        isTemporary: (problem) => problem.message === "sibuk",
      },
    };
  }
  test("operasi cepat mengembalikan hasilnya", async () => {
    assert.equal(await withTimeout(async () => 7, 1000), 7);
  });
  test("operasi lambat dihentikan dan diberi tahu", async () => {
    let received;
    await assert.rejects(withTimeout((signal) => {
      received = signal;
      return new Promise(() => {});
    }, 20), { code: "TIMEOUT" });
    assert.equal(received.aborted, true);
  });
  test("galat asli diteruskan", async () => {
    await assert.rejects(withTimeout(async () => { throw new Error("rusak"); }, 1000), { message: "rusak" });
  });
  test("berhasil langsung tanpa menunggu", async () => {
    const { operation, options, state } = flaky(0);
    assert.equal(await retry(operation, options), "berhasil");
    assert.deepEqual(state, { calls: 1, waits: [] });
  });
  test("gangguan sementara dicoba lagi dengan jeda berlipat", async () => {
    const { operation, options, state } = flaky(3);
    assert.equal(await retry(operation, options), "berhasil");
    assert.deepEqual(state, { calls: 4, waits: [100, 200, 400] });
  });
  test("berhenti setelah percobaan habis tanpa jeda tambahan", async () => {
    const { operation, options, state } = flaky(9);
    await assert.rejects(retry(operation, options), { message: "sibuk" });
    assert.deepEqual(state, { calls: 4, waits: [100, 200, 400] });
  });
  test("galat tetap tidak dicoba ulang", async () => {
    const { operation, options, state } = flaky(9, new Error("data salah"));
    await assert.rejects(retry(operation, options), { message: "data salah" });
    assert.equal(state.calls, 1);
  });
}
