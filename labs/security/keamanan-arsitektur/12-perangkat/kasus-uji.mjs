import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";

export function check({ signMessage, createVerifier }) {
  const message = { deviceId: "esp-1", at: 10_000, nonce: "n1", celsius: 25 };
  const setup = (time = 10_000) => createVerifier({
    secrets: new Map([["esp-1", "kunci-satu"], ["esp-2", "kunci-dua"]]),
    now: () => time,
    maxAgeMs: 5000,
  });
  test("tanda tangan memakai HMAC SHA-256", () => {
    const expected = createHmac("sha256", "kunci-satu").update('["esp-1",10000,"n1",25]').digest("hex");
    assert.equal(signMessage("kunci-satu", message), expected);
  });
  test("pesan asli diterima", () => {
    assert.equal(setup().verify(message, signMessage("kunci-satu", message)), "sah");
  });
  test("perangkat yang tidak terdaftar ditolak", () => {
    const foreign = { ...message, deviceId: "esp-9" };
    assert.equal(setup().verify(foreign, signMessage("kunci-satu", foreign)), "perangkat-asing");
  });
  test("isi yang diubah membuat tanda tangan salah", () => {
    const signature = signMessage("kunci-satu", message);
    assert.equal(setup().verify({ ...message, celsius: 99 }, signature), "tanda-tangan-salah");
    assert.equal(setup().verify({ ...message, deviceId: "esp-2" }, signature), "tanda-tangan-salah");
  });
  test("tanda tangan kosong atau pendek tidak menghentikan program", () => {
    for (const signature of ["", "abc", undefined, null]) {
      assert.equal(setup().verify(message, signature), "tanda-tangan-salah");
    }
  });
  test("umur pesan diperiksa ke dua arah", () => {
    const signature = signMessage("kunci-satu", message);
    assert.equal(setup(15_000).verify(message, signature), "sah");
    assert.equal(setup(15_001).verify(message, signature), "kedaluwarsa");
    assert.equal(setup(4_999).verify(message, signature), "kedaluwarsa");
  });
  test("pesan yang direkam tidak bisa dikirim ulang", () => {
    const verifier = setup();
    const signature = signMessage("kunci-satu", message);
    assert.equal(verifier.verify(message, signature), "sah");
    assert.equal(verifier.verify(message, signature), "ulang");
  });
  test("pesan palsu tidak menghabiskan nonce asli", () => {
    const verifier = setup();
    assert.equal(verifier.verify(message, "palsu"), "tanda-tangan-salah");
    assert.equal(verifier.verify(message, signMessage("kunci-satu", message)), "sah");
  });
  test("dua perangkat boleh memakai nonce yang sama", () => {
    const verifier = setup();
    const other = { ...message, deviceId: "esp-2" };
    assert.equal(verifier.verify(message, signMessage("kunci-satu", message)), "sah");
    assert.equal(verifier.verify(other, signMessage("kunci-dua", other)), "sah");
  });
}
