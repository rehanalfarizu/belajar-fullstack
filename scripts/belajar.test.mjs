import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const entry = fileURLToPath(new URL("./belajar.mjs", import.meta.url));

test("peta kegiatan menautkan setiap materi dengan prasyarat yang sama", () => {
  const catalog = JSON.parse(readFileSync(new URL("../academy/curriculum/catalog.json", import.meta.url), "utf8"));
  const curriculum = readFileSync(new URL("../CURRICULUM.md", import.meta.url), "utf8");
  const rows = new Map([...curriculum.matchAll(/^\| `([a-z0-9-]+)` · \[(.*?)\]\(([^)]+)\) \| [^|]+ \| ([^|]+) \| ([^|]+) \|$/gm)]
    .map(([, id, title, source, prerequisites, evidence]) => [id, { title, source, prerequisites, evidence }]));
  assert.equal(rows.size, catalog.length);
  for (const item of catalog) {
    const prerequisites = item.requires.map((id) => `\`${id}\``).join(", ") || "Mulai di sini";
    assert.deepEqual(rows.get(item.id), { title: item.title, source: item.path, prerequisites, evidence: item.evidence }, item.id);
  }
});

function openTestSession(context) {
  const directory = mkdtempSync(join(tmpdir(), "uji-akademi-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const progress = join(directory, "sesi.jsonl");
  const practice = join(directory, "praktik");
  const run = (...args) => spawnSync(process.execPath, [entry, ...args], {
    cwd: directory,
    encoding: "utf8",
    env: { ...process.env, ACADEMY_PROGRESS_FILE: progress, ACADEMY_PRACTICE_DIR: practice },
  });
  return { progress, practice, run };
}

test("sesi awal dimulai dari fondasi tanpa membuat catatan fiktif", (context) => {
  const { progress, run } = openTestSession(context);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /komputer · Komputer, berkas, proses, dan terminal · tingkat 0/);
  assert.equal(existsSync(progress), false);
});

test("pilihan dan bukti bisa dibaca pada proses Node berikutnya", (context) => {
  const { run } = openTestSession(context);
  assert.equal(run("pilih", "perulangan").status, 0);
  assert.equal(run("catat", "perulangan", "3", "Prediksi tiga putaran", "Akumulator", "Batas salah").status, 0);
  const status = run("status");
  assert.equal(status.status, 0, status.stderr);
  assert.match(status.stdout, /perulangan · .* · tingkat 3/);
  assert.match(status.stdout, /Bukti terakhir: Prediksi tiga putaran/);
  assert.match(status.stdout, /Perlu diulang: Akumulator/);
  assert.match(run("riwayat").stdout, /Galat: Batas salah/);
});

test("bukti lama tetap berlaku sebagai prasyarat", (context) => {
  const { run, progress } = openTestSession(context);
  assert.equal(run("catat", "fondasi", "3", "Memodifikasi contoh").status, 0);
  assert.match(run("pilih", "rust-dasar").stdout, /Prasyarat yang belum dibuktikan: fondasi/);
  writeFileSync(progress, JSON.stringify({
    type: "catat", id: "fondasi", level: 4, evidence: "Bukti dari sesi lama",
    weakness: "", error: "", at: "2026-12-03T01:00:00Z",
  }) + "\n");
  assert.doesNotMatch(run("pilih", "rust-dasar").stdout, /Prasyarat yang belum dibuktikan/);
});

test("menyiapkan ulang praktikum menjaga jawaban milik pelajar", (context) => {
  const { run, practice } = openTestSession(context);
  assert.equal(run("praktik", "komputer").status, 0);
  const answer = join(practice, "komputer", "mandiri.mjs");
  writeFileSync(answer, "// Catatan percobaan pelajar.\n");
  assert.equal(run("praktik", "komputer").status, 0);
  assert.equal(readFileSync(answer, "utf8"), "// Catatan percobaan pelajar.\n");
  assert.match(run("status").stdout, /Panduan praktik: labs\/fundamentals\/siklus\/komputer/);
});

test("catatan bantuan penuh tampil dan tidak memenuhi bukti mandiri", (context) => {
  const { run } = openTestSession(context);
  assert.equal(run("bukti", "komputer", "kode-mandiri", "penuh", "Membaca solusi dengan tutor").status, 0);
  assert.match(run("status").stdout, /kode-mandiri · penuh · Membaca solusi/);
  const attempt = run("catat", "komputer", "4", "Membaca semua materi");
  assert.equal(attempt.status, 1);
  assert.match(attempt.stderr, /Bukti belum memadai.*kode-mandiri/);
});

test("uji yang masih merah mencegah pencatatan kelulusan", (context) => {
  const { run } = openTestSession(context);
  assert.equal(run("praktik", "komputer").status, 0);
  for (const aspect of ["teori", "baca-kode", "prediksi", "kode-mandiri", "debugging",
    "pengujian", "refaktor", "keamanan", "nalar"]) {
    assert.equal(run("bukti", "komputer", aspect, "mandiri", "Bukti simulasi untuk pengujian CLI").status, 0);
  }
  const attempt = run("catat", "komputer", "4", "Permintaan tingkat empat");
  assert.equal(attempt.status, 1);
  assert.match(attempt.stderr, /Perbaiki uji komputer/);
  assert.doesNotMatch(run("riwayat").stdout, /tingkat 4/);
});

test("kegiatan yang belum siap menyarankan prasyarat paling awal", (context) => {
  const { run } = openTestSession(context);
  assert.equal(run("pilih", "perulangan").status, 0);
  assert.match(run("status").stdout, /prasyaratnya terpenuhi\nkomputer · Komputer, berkas, proses, dan terminal/);
});

test("perintah catat menolak ID, tingkat, dan bukti yang tidak valid", (context) => {
  const { progress, run } = openTestSession(context);
  for (const args of [["unknown", "4", "bukti"], ["html", "9", "bukti"], ["html", "4", " "]]) {
    assert.equal(run("catat", ...args).status, 1);
  }
  assert.equal(existsSync(progress), false);
});

test("baris sah tanpa baris baru dipertahankan saat menambah pilihan", (context) => {
  const { progress, run } = openTestSession(context);
  writeFileSync(progress, JSON.stringify({ type: "pilih", id: "html", at: "2026-12-03T01:00:00Z" }));
  assert.equal(run("pilih", "komputer").status, 0);
  const result = run("periksa");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /2 catatan sesi/);
});

test("berkas rusak dilaporkan dan tidak ditimpa", (context) => {
  const { progress, run } = openTestSession(context);
  writeFileSync(progress, "{rusak\n");
  const result = run("pilih", "html");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Baris 1 di catatan kemajuan tidak valid/);
  assert.equal(readFileSync(progress, "utf8"), "{rusak\n");
});
