// Jawaban acuan bab 13. Buka setelah kamu menyelesaikan auditmu sendiri.
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";

const SCRYPT = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const MAX_BODY = 10_000;
const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const SESSION_MS = 60 * 60 * 1000;

class PublicError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---- Kata sandi ----
// Versi Sync cukup untuk latihan. Di server ramai, pakai versi async seperti bab 06.
function hashPassword(password) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${scryptSync(password, salt, 32, SCRYPT).toString("hex")}`;
}
function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  return timingSafeEqual(scryptSync(password, Buffer.from(salt, "hex"), 32, SCRYPT), Buffer.from(hash, "hex"));
}

// Dihitung sekali saat berkas dimuat karena hashing sengaja dibuat lambat.
const dummyHash = hashPassword("bukan-akun");
const seedUsers = [["admin", "admin"], ["nina", "pemilik"], ["eka", "pemilik"]]
  .map(([name, role]) => [name, hashPassword(`${name}-latihan`), role]);

// ---- Penyimpanan: satu-satunya bagian yang mengenal SQL ----
function createStore() {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT UNIQUE, password TEXT, role TEXT);
    CREATE TABLE devices (id INTEGER PRIMARY KEY, name TEXT, owner_id INTEGER);
    CREATE TABLE readings (id INTEGER PRIMARY KEY, room TEXT, celsius REAL, note TEXT);
    INSERT INTO devices VALUES (1, 'sensor-kamar', 2), (2, 'sensor-dapur', 3);
    INSERT INTO readings (room, celsius, note) VALUES ('kamar', 25, 'pagi'), ('dapur', 31, 'siang');
  `);
  const addUser = db.prepare("INSERT INTO users (name, password, role) VALUES (?, ?, ?)");
  for (const user of seedUsers) addUser.run(...user);
  return {
    db,
    findUser: (name) => db.prepare("SELECT * FROM users WHERE name = ?").get(name),
    listUsers: () => db.prepare("SELECT id, name, role FROM users").all(),
    findDevice: (id) => db.prepare("SELECT * FROM devices WHERE id = ?").get(id),
    listReadings: () => db.prepare("SELECT room, celsius, note FROM readings ORDER BY id").all(),
    findReadings: (room) => db.prepare("SELECT room, celsius, note FROM readings WHERE room = ?").all(room),
    addReading: ({ room, celsius, note }) =>
      db.prepare("INSERT INTO readings (room, celsius, note) VALUES (?, ?, ?)").run(room, celsius, note),
  };
}

// ---- Pintu masuk dan keluar data ----
const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (character) => entities[character]);

async function readBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size <= MAX_BODY) chunks.push(chunk);
  }
  if (size > MAX_BODY) throw new PublicError(413, "Data terlalu besar.");
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new PublicError(400, "Data tidak bisa dibaca.");
  }
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw new PublicError(400, "Data tidak sah.");
  }
  return body;
}

function parseReading({ room, celsius, note = "" }) {
  const valid = typeof room === "string" && /^[a-z0-9-]{1,30}$/.test(room)
    && Number.isFinite(celsius) && celsius >= -40 && celsius <= 85
    && typeof note === "string" && note.length <= 200;
  if (!valid) throw new PublicError(400, "Data tidak sah.");
  return { room, celsius, note };
}

function sendJson(response, status, value, headers = {}) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff", ...headers,
  });
  response.end(JSON.stringify(value));
}

export function createApp({ origin = "http://localhost:3013" } = {}) {
  const store = createStore();
  const sessions = new Map();
  const failures = new Map();

  function login({ name, password }) {
    if (typeof name !== "string" || typeof password !== "string" || password.length > 200) {
      throw new PublicError(400, "Data tidak sah.");
    }
    const previous = failures.get(name);
    const entry = previous && Date.now() < previous.startedAt + WINDOW_MS
      ? previous : { count: 0, startedAt: Date.now() };
    if (entry.count >= MAX_FAILURES) throw new PublicError(429, "Terlalu banyak percobaan. Coba lagi nanti.");

    const user = store.findUser(name);
    const matches = verifyPassword(password, user?.password ?? dummyHash);
    if (!user || !matches) {
      failures.set(name, { ...entry, count: entry.count + 1 });
      throw new PublicError(401, "Nama atau kata sandi salah.");
    }
    failures.delete(name);
    const sid = randomBytes(32).toString("hex");
    sessions.set(sid, { user: { id: user.id, name: user.name, role: user.role }, expiresAt: Date.now() + SESSION_MS });
    return { sid, name: user.name };
  }

  function currentUser(request) {
    const sid = /(?:^|;\s*)sid=([^;]+)/.exec(request.headers.cookie ?? "")?.[1];
    const session = sessions.get(sid);
    if (!session || Date.now() >= session.expiresAt) {
      sessions.delete(sid);
      throw new PublicError(401, "Silakan masuk.");
    }
    return session.user;
  }

  async function handle(request, response) {
    const url = new URL(request.url, origin);
    const route = `${request.method} ${url.pathname}`;
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method) && request.headers.origin !== origin) {
      throw new PublicError(403, "Asal permintaan tidak diizinkan.");
    }

    if (route === "GET /") {
      const items = store.listReadings()
        .map((row) => `<li>${escapeHtml(row.room)}: ${escapeHtml(row.celsius)} derajat. ${escapeHtml(row.note)}</li>`);
      response.writeHead(200, {
        "content-type": "text/html; charset=utf-8", "content-security-policy": "default-src 'self'",
        "x-content-type-options": "nosniff",
      });
      return response.end(`<!doctype html><html lang="id"><title>Pemantau suhu</title><ul>${items.join("")}</ul></html>`);
    }
    if (route === "POST /login") {
      const { sid, name } = login(await readBody(request));
      // Tambahkan Secure saat aplikasi memakai HTTPS.
      return sendJson(response, 200, { name }, {
        "set-cookie": `sid=${sid}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MS / 1000}`,
      });
    }

    const user = currentUser(request);
    if (route === "GET /readings") return sendJson(response, 200, store.findReadings(url.searchParams.get("room") ?? ""));
    if (route === "POST /readings") {
      const reading = parseReading(await readBody(request));
      store.addReading(reading);
      return sendJson(response, 201, reading);
    }
    if (request.method === "GET" && url.pathname.startsWith("/devices/")) {
      const device = store.findDevice(Number(url.pathname.slice("/devices/".length)));
      if (!device || (user.role !== "admin" && device.owner_id !== user.id)) {
        throw new PublicError(404, "Perangkat tidak ditemukan.");
      }
      return sendJson(response, 200, { id: device.id, name: device.name });
    }
    if (route === "GET /admin/users") {
      if (user.role !== "admin") throw new PublicError(403, "Khusus admin.");
      return sendJson(response, 200, store.listUsers());
    }
    throw new PublicError(404, "Alamat tidak ditemukan.");
  }

  const server = createServer((request, response) => {
    handle(request, response).catch((error) => {
      if (error instanceof PublicError) return sendJson(response, error.status, { error: error.message });
      const requestId = randomBytes(4).toString("hex");
      console.error(`[${requestId}] ${error.message}`);
      sendJson(response, 500, { error: "Terjadi kesalahan di server.", requestId });
    });
  });
  return { server, db: store.db };
}
