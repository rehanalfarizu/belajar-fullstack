import { appendFileSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { practicePath, preparePractice, testPractice, verifyPractice } from "./praktik.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const progressFile = process.env.ACADEMY_PROGRESS_FILE ?? resolve(root, "progress/sesi.jsonl");
const validId = /^[a-z][a-z0-9-]*$/;
const aspects = [
  "teori", "baca-kode", "prediksi", "kode-mandiri", "debugging",
  "pengujian", "refaktor", "keamanan", "nalar", "proyek",
];
const assistance = ["mandiri", "petunjuk", "parsial", "penuh", "belum"];
const sessionDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function loadCatalog() {
  const catalog = JSON.parse(readFileSync(resolve(root, "academy/curriculum/catalog.json"), "utf8"));
  if (!Array.isArray(catalog) || catalog.length === 0) throw new Error("Katalog kegiatan masih kosong.");

  const byId = new Map();
  for (const item of catalog) {
    if (!item || typeof item.id !== "string" || !validId.test(item.id) || byId.has(item.id)) {
      throw new Error(`ID kegiatan tidak valid atau dipakai dua kali: ${item?.id}`);
    }
    if (!/^[A-I]$/.test(item.domain) || !["pelajaran", "lab", "proyek", "penilaian"].includes(item.type)
      || typeof item.title !== "string" || !item.title.trim()
      || typeof item.evidence !== "string" || !item.evidence.trim() || !Array.isArray(item.requires)
      || new Set(item.requires).size !== item.requires.length
      || (item.practice !== undefined && typeof item.practice !== "boolean")) {
      throw new Error(`Lengkapi bidang, jenis, judul, prasyarat, dan bukti untuk ${item.id}.`);
    }
    if (typeof item.path !== "string" || !/^[\w-][\w./-]*\.md$/.test(item.path)
      || item.path.split("/").includes("..") || !statSync(resolve(root, item.path), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`Berkas materi ${item.id} tidak ditemukan: ${item.path}`);
    }
    if (item.practice === true) verifyPractice(item.id);
    byId.set(item.id, item);
  }

  const checked = new Set();
  const visiting = new Set();
  function checkPrerequisites(id) {
    if (checked.has(id)) return;
    if (!byId.has(id)) throw new Error(`Prasyarat tidak dikenal: ${id}`);
    if (visiting.has(id)) throw new Error(`Prasyarat membentuk siklus di ${id}.`);
    visiting.add(id);
    for (const prerequisite of byId.get(id).requires) checkPrerequisites(prerequisite);
    visiting.delete(id);
    checked.add(id);
  }
  for (const id of byId.keys()) checkPrerequisites(id);
  return byId;
}

function readEvents(catalog) {
  let contents;
  try {
    contents = readFileSync(progressFile, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return { events: [], needsSeparator: false };
    throw error;
  }

  const events = contents.split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return [];
    try {
      const event = JSON.parse(line);
      if (!catalog.has(event.id) || !Number.isFinite(Date.parse(event.at))) throw new Error();
      if (event.type === "pilih") return [event];
      if (event.type === "bukti" && aspects.includes(event.aspect) && assistance.includes(event.assistance)
        && typeof event.evidence === "string" && event.evidence.trim()) return [event];
      if (event.type !== "catat" || !Number.isInteger(event.level) || event.level < 1 || event.level > 6
        || typeof event.evidence !== "string" || !event.evidence.trim()
        || typeof event.weakness !== "string" || typeof event.error !== "string") throw new Error();
      return [event];
    } catch {
      throw new Error(`Baris ${index + 1} di catatan kemajuan tidak valid. Periksa ${progressFile}.`);
    }
  });
  return { events, needsSeparator: contents.length > 0 && !contents.endsWith("\n") };
}

function record(event, needsSeparator) {
  const row = JSON.stringify({ ...event, at: new Date().toISOString() });
  appendFileSync(progressFile, `${needsSeparator ? "\n" : ""}${row}\n`, { mode: 0o600 });
}

function printItem(item, latest) {
  const missing = item.requires.filter((id) => (latest.get(id)?.level ?? 0) < 4);
  const level = latest.get(item.id)?.level ?? 0;
  console.log(`${item.id} · ${item.title} · tingkat ${level}`);
  if (item.practice) {
    console.log(`  Panduan praktik: ${practicePath(item.id)}`);
    console.log(`  Siapkan berkas: npm run belajar -- praktik ${item.id}`);
  } else {
    console.log(`  Buka ${item.path}`);
  }
  console.log(`  Bukti yang dicari: ${item.evidence}`);
  if (missing.length) console.log(`  Prasyarat yang belum dibuktikan: ${missing.join(", ")}`);
}

function nextPrerequisite(item, catalog, latest) {
  for (const id of item.requires) {
    if ((latest.get(id)?.level ?? 0) >= 4) continue;
    const prerequisite = catalog.get(id);
    return nextPrerequisite(prerequisite, catalog, latest) ?? prerequisite;
  }
  return undefined;
}

function latestEvidence(events, id) {
  return new Map(events.filter((event) => event.type === "bukti" && event.id === id)
    .map((event) => [event.aspect, event]));
}

function missingEvidence(item, events) {
  const recorded = latestEvidence(events, item.id);
  const required = item.type === "proyek" ? aspects : aspects.filter((aspect) => aspect !== "proyek");
  return required.filter((aspect) => {
    const level = recorded.get(aspect)?.assistance;
    if (aspect === "kode-mandiri") return level !== "mandiri";
    return !["mandiri", "petunjuk"].includes(level);
  });
}

function run([command = "status", ...args]) {
  const catalog = loadCatalog();
  const { events, needsSeparator } = readEvents(catalog);
  const latest = new Map(events.filter((event) => event.type === "catat").map((event) => [event.id, event]));

  if (command === "periksa" && args.length === 0) {
    console.log(`Katalog sah: ${catalog.size} kegiatan, ${events.length} catatan sesi.`);
  } else if (command === "daftar" && args.length === 0) {
    for (const item of catalog.values()) printItem(item, latest);
  } else if (command === "status" && args.length === 0) {
    const active = events.at(-1)?.id ?? "komputer";
    const item = catalog.get(active);
    console.log("Sesi terakhir atau titik mulai yang sudah dipilih");
    printItem(item, latest);
    if (latest.has(active)) {
      const event = latest.get(active);
      console.log(`  Bukti terakhir: ${event.evidence}`);
      if (event.weakness) console.log(`  Perlu diulang: ${event.weakness}`);
      if (event.error) console.log(`  Galat yang dicatat: ${event.error}`);
    }
    const evidence = latestEvidence(events, active);
    for (const [aspect, entry] of evidence) console.log(`  ${aspect} · ${entry.assistance} · ${entry.evidence}`);
    const ready = [...catalog.values()].filter((candidate) =>
      candidate.id !== active && (latest.get(candidate.id)?.level ?? 0) < 4
      && candidate.requires.every((id) => (latest.get(id)?.level ?? 0) >= 4));
    const next = nextPrerequisite(item, catalog, latest)
      ?? ((latest.get(active)?.level ?? 0) >= 4
        ? ready.find((candidate) => candidate.requires.includes(active)) ?? ready[0]
        : undefined);
    if (next) {
      console.log("\nKegiatan berikutnya yang prasyaratnya terpenuhi");
      printItem(next, latest);
    }
  } else if (command === "riwayat" && args.length === 0) {
    if (!events.length) console.log("Belum ada catatan kemajuan.");
    for (const event of events.slice(-20)) {
      const date = sessionDate.format(new Date(event.at));
      const summary = event.type === "bukti"
        ? `${event.aspect} · ${event.assistance} · ${event.evidence}`
        : event.type === "catat" ? `tingkat ${event.level} · ${event.evidence}` : "dipilih";
      console.log(`${date} · ${event.id} · ${summary}`);
      if (event.weakness) console.log(`  Perlu diulang: ${event.weakness}`);
      if (event.error) console.log(`  Galat: ${event.error}`);
    }
  } else if (["praktik", "uji"].includes(command)) {
    const [id, stage] = args;
    if (!catalog.get(id)?.practice) throw new Error("ID itu belum memiliki paket praktik. Lihat kurikulum.");
    if (command === "praktik" && args.length === 1) {
      preparePractice(id);
      if (events.at(-1)?.id !== id) record({ type: "pilih", id }, needsSeparator);
    } else if (command === "uji" && args.length <= 2) {
      process.exitCode = testPractice(id, stage);
    } else {
      throw new Error("Gunakan praktik ID atau uji ID [TAHAP].");
    }
  } else if (command === "bukti") {
    const [id, aspect, received, evidence = ""] = args;
    if (args.length !== 4 || !catalog.has(id) || !aspects.includes(aspect)
      || !assistance.includes(received) || !evidence.trim()) {
      throw new Error('Gunakan bukti ID ASPEK BANTUAN "BUKTI". Lihat progress/README.md.');
    }
    record({ type: "bukti", id, aspect, assistance: received, evidence: evidence.trim() }, needsSeparator);
    console.log(`Bukti ${aspect} untuk ${id} tersimpan sebagai ${received}.`);
  } else if (["pilih", "catat"].includes(command)) {
    const [id, level, evidence = "", weakness = "", error = ""] = args;
    if (!catalog.has(id)) throw new Error("ID kegiatan tidak dikenal. Jalankan npm run belajar -- daftar.");
    if (command === "pilih" && args.length === 1) {
      record({ type: "pilih", id }, needsSeparator);
      printItem(catalog.get(id), latest);
    } else if (command === "catat" && args.length >= 3 && args.length <= 5
      && /^[1-6]$/.test(level) && evidence.trim()) {
      const item = catalog.get(id);
      if (Number(level) >= 4) {
        const prerequisite = nextPrerequisite(item, catalog, latest);
        if (prerequisite) throw new Error(`Buktikan prasyarat ${prerequisite.id} terlebih dahulu.`);
        const missing = missingEvidence(item, events);
        if (missing.length) throw new Error(`Bukti belum memadai untuk tingkat 4: ${missing.join(", ")}.`);
        if (item.practice && testPractice(id) !== 0) throw new Error(`Perbaiki uji ${id} sebelum menyimpan tingkat penguasaan.`);
      }
      record(
        { type: "catat", id, level: Number(level), evidence: evidence.trim(), weakness: weakness.trim(), error: error.trim() },
        needsSeparator,
      );
      console.log(`Tingkat ${level} dan bukti untuk ${id} tersimpan.`);
    } else {
      throw new Error('Gunakan pilih ID atau catat ID TINGKAT "BUKTI" ["KONSEP LEMAH"] ["GALAT"].');
    }
  } else {
    throw new Error("Perintah yang tersedia: status, daftar, pilih, praktik, uji, bukti, catat, riwayat, dan periksa.");
  }
}

try {
  run(process.argv.slice(2));
} catch (error) {
  console.error(`Galat: ${error.message}`);
  process.exitCode = 1;
}
