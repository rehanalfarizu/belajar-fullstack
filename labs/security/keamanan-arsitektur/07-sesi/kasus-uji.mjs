import assert from "node:assert/strict";
import test from "node:test";

export function check({ createSessions, createLoginLimiter }) {
  function setup() {
    const clock = { time: 0 };
    const now = () => clock.time;
    return {
      clock,
      sessions: createSessions({ now, ttlMs: 1000 }),
      limiter: createLoginLimiter({ now, max: 3, windowMs: 1000 }),
    };
  }
  test("token panjang, acak, dan bisa dibaca kembali", () => {
    const { sessions } = setup();
    const first = sessions.create("u1");
    const second = sessions.create("u1");
    assert.match(first, /^[0-9a-f]{64}$/);
    assert.notEqual(first, second);
    assert.equal(sessions.read(first), "u1");
  });
  test("token karangan ditolak", () => {
    const { sessions } = setup();
    assert.equal(sessions.read("1"), null);
    assert.equal(sessions.read(undefined), null);
  });
  test("sesi berakhir tepat saat umurnya habis", () => {
    const { sessions, clock } = setup();
    const token = sessions.create("u1");
    clock.time = 999;
    assert.equal(sessions.read(token), "u1");
    clock.time = 1000;
    assert.equal(sessions.read(token), null);
  });
  test("keluar hanya menghapus satu sesi", () => {
    const { sessions } = setup();
    const phone = sessions.create("u1");
    const laptop = sessions.create("u1");
    sessions.revoke(phone);
    assert.equal(sessions.read(phone), null);
    assert.equal(sessions.read(laptop), "u1");
  });
  test("diblokir setelah tiga kegagalan, hanya untuk key itu", () => {
    const { limiter } = setup();
    limiter.fail("nina");
    limiter.fail("nina");
    assert.equal(limiter.isBlocked("nina"), false);
    limiter.fail("nina");
    assert.equal(limiter.isBlocked("nina"), true);
    assert.equal(limiter.isBlocked("eka"), false);
  });
  test("jendela dihitung sejak kegagalan pertama", () => {
    const { limiter, clock } = setup();
    limiter.fail("nina");
    clock.time = 900;
    limiter.fail("nina");
    limiter.fail("nina");
    assert.equal(limiter.isBlocked("nina"), true);
    clock.time = 1000;
    assert.equal(limiter.isBlocked("nina"), false);
    limiter.fail("nina");
    assert.equal(limiter.isBlocked("nina"), false);
  });
  test("berhasil masuk menghapus hitungan", () => {
    const { limiter } = setup();
    limiter.fail("nina");
    limiter.fail("nina");
    limiter.succeed("nina");
    limiter.fail("nina");
    assert.equal(limiter.isBlocked("nina"), false);
  });
}
