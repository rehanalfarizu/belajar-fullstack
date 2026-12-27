// Bab 13 · Aplikasi pemantau suhu yang SENGAJA RENTAN.
// Jalankan hanya di laptopmu. Jangan dipasang di internet atau dipakai dengan data asli.
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

function openDatabase() {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT UNIQUE, password TEXT, role TEXT);
    CREATE TABLE devices (id INTEGER PRIMARY KEY, name TEXT, owner_id INTEGER);
    CREATE TABLE readings (id INTEGER PRIMARY KEY, room TEXT, celsius REAL, note TEXT);
    INSERT INTO devices VALUES (1, 'sensor-kamar', 2), (2, 'sensor-dapur', 3);
    INSERT INTO readings (room, celsius, note) VALUES ('kamar', 25, 'pagi'), ('dapur', 31, 'siang');
  `);
  const addUser = db.prepare("INSERT INTO users (name, password, role) VALUES (?, ?, ?)");
  addUser.run("admin", "admin-latihan", "admin");
  addUser.run("nina", "nina-latihan", "pemilik");
  addUser.run("eka", "eka-latihan", "pemilik");
  return db;
}

async function readBody(request) {
  let text = "";
  for await (const chunk of request) text += chunk;
  return JSON.parse(text);
}

function sendJson(response, status, value, headers = {}) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8", ...headers });
  response.end(JSON.stringify(value));
}

// origin adalah alamat halaman yang boleh mengubah data.
export function createApp({ origin = "http://localhost:3013" } = {}) {
  const db = openDatabase();
  const sessions = new Map();
  let nextSession = 1;

  function currentUser(request) {
    const sid = /(?:^|;\s*)sid=([^;]+)/.exec(request.headers.cookie ?? "")?.[1];
    return sessions.get(sid) ?? null;
  }

  async function handle(request, response) {
    const url = new URL(request.url, origin);
    const route = `${request.method} ${url.pathname}`;

    if (route === "GET /") {
      const rows = db.prepare("SELECT room, celsius, note FROM readings ORDER BY id").all();
      const items = rows.map((row) => `<li>${row.room}: ${row.celsius} derajat. ${row.note}</li>`);
      response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return response.end(`<!doctype html><html lang="id"><title>Pemantau suhu</title><ul>${items.join("")}</ul></html>`);
    }

    if (route === "POST /login") {
      const { name, password } = await readBody(request);
      const user = db.prepare("SELECT * FROM users WHERE name = ? AND password = ?").get(name, password);
      if (!user) return sendJson(response, 401, { error: "Nama atau kata sandi salah." });
      const sid = String(nextSession++);
      sessions.set(sid, user);
      return sendJson(response, 200, { name: user.name }, { "set-cookie": `sid=${sid}; Path=/` });
    }

    const user = currentUser(request);
    if (!user) return sendJson(response, 401, { error: "Silakan masuk." });

    if (route === "GET /readings") {
      const room = url.searchParams.get("room") ?? "";
      const rows = db.prepare(`SELECT room, celsius, note FROM readings WHERE room = '${room}'`).all();
      return sendJson(response, 200, rows);
    }

    if (route === "POST /readings") {
      const { room, celsius, note } = await readBody(request);
      db.prepare("INSERT INTO readings (room, celsius, note) VALUES (?, ?, ?)").run(room, celsius, note);
      return sendJson(response, 201, { room, celsius, note });
    }

    if (request.method === "GET" && url.pathname.startsWith("/devices/")) {
      const id = Number(url.pathname.slice("/devices/".length));
      const device = db.prepare("SELECT * FROM devices WHERE id = ?").get(id);
      if (!device) return sendJson(response, 404, { error: "Perangkat tidak ditemukan." });
      return sendJson(response, 200, { id: device.id, name: device.name });
    }

    if (route === "GET /admin/users") {
      return sendJson(response, 200, db.prepare("SELECT * FROM users").all());
    }

    return sendJson(response, 404, { error: "Alamat tidak ditemukan." });
  }

  const server = createServer((request, response) => {
    handle(request, response).catch((error) => {
      sendJson(response, 500, { error: error.message, stack: error.stack });
    });
  });
  return { server, db };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createApp().server.listen(3013, "127.0.0.1", () => {
    console.log("Buka http://localhost:3013. Hentikan dengan Ctrl+C.");
  });
}
