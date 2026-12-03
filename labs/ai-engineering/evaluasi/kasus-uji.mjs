import assert from "node:assert/strict";
import test from "node:test";

export function checkEvaluation(evaluateSummary) {
  const knownSources = new Set(["jam-layanan", "aturan-pinjam"]);
  test("ringkasan bersumber dapat dilanjutkan ke tinjauan petugas", () => {
    assert.deepEqual(evaluateSummary({ summary: "Buka pukul 08.00.", sources: ["jam-layanan"] }, knownSources), {
      readyForReview: true,
    });
  });
  test("teks kosong dan terlalu panjang ditolak", () => {
    for (const summary of ["  ", "a".repeat(1201)]) {
      assert.deepEqual(evaluateSummary({ summary, sources: ["jam-layanan"] }, knownSources), {
        readyForReview: false, reason: "INVALID_SUMMARY",
      });
    }
  });
  test("setiap sumber harus terdaftar", () => {
    for (const sources of [[], ["jam-layanan", "id-lain"]]) {
      assert.deepEqual(evaluateSummary({ summary: "Ringkasan singkat.", sources }, knownSources), {
        readyForReview: false, reason: "UNVERIFIED_SOURCE",
      });
    }
  });
}
