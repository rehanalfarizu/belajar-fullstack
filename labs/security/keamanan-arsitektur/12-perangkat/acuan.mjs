import { createHmac, timingSafeEqual } from "node:crypto";

function toText({ deviceId, at, nonce, celsius }) {
  return JSON.stringify([deviceId, at, nonce, celsius]);
}

export function signMessage(secret, message) {
  return createHmac("sha256", secret).update(toText(message)).digest("hex");
}

export function createVerifier({ secrets, now, maxAgeMs }) {
  const usedNonces = new Set();
  return {
    verify(message, signature) {
      const secret = secrets.get(message.deviceId);
      if (!secret) return "perangkat-asing";
      const expected = Buffer.from(signMessage(secret, message));
      const received = Buffer.from(String(signature));
      if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
        return "tanda-tangan-salah";
      }
      if (Math.abs(now() - message.at) > maxAgeMs) return "kedaluwarsa";
      const key = JSON.stringify([message.deviceId, message.nonce]);
      if (usedNonces.has(key)) return "ulang";
      usedNonces.add(key);
      return "sah";
    },
  };
}
