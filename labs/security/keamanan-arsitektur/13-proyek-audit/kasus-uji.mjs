import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";

const origin = "http://localhost:3013";

export function check({ createApp }) {
  async function start(context) {
    const { server, db } = createApp({ origin });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    context.after(() => { server.closeAllConnections(); server.close(); });
    const base = `http://127.0.0.1:${server.address().port}`;

    const get = (path, cookie = "") => fetch(base + path, { headers: { cookie } });
    const post = (path, body, { cookie = "", from = origin } = {}) => fetch(base + path, {
      method: "POST",
      headers: { "content-type": "application/json", cookie, ...(from ? { origin: from } : {}) },
      body: typeof body === "string" ? body : JSON.stringify(body),
    });
    const login = async (name) => {
      const response = await post("/login", { name, password: `${name}-latihan` });
      assert.equal(response.status, 200, `${name} harus bisa masuk`);
      const header = response.headers.get("set-cookie");
      return { header, cookie: header.split(";")[0] };
    };
    return { db, get, post, login };
  }

  test("Fungsi: masuk, menambah, dan membaca data tetap bekerja", async (context) => {
    const { get, post, login } = await start(context);
    const { cookie } = await login("nina");
    const reading = { room: "teras", celsius: 28, note: "sore" };
    assert.equal((await post("/readings", reading, { cookie })).status, 201);
    assert.deepEqual(await (await get("/readings?room=teras", cookie)).json(), [reading]);
    assert.match(await (await get("/")).text(), /teras: 28 derajat\. sore/);
  });
  test("Fungsi: pemilik dan admin membaca perangkat", async (context) => {
    const { get, login } = await start(context);
    for (const name of ["nina", "admin"]) {
      const { cookie } = await login(name);
      assert.deepEqual(await (await get("/devices/1", cookie)).json(), { id: 1, name: "sensor-kamar" });
    }
  });
  test("Fungsi: tanpa masuk dijawab 401", async (context) => {
    const { get } = await start(context);
    assert.equal((await get("/readings?room=kamar")).status, 401);
  });

  test("T1: pencarian ruangan tahan injeksi SQL", async (context) => {
    const { get, login } = await start(context);
    const { cookie } = await login("nina");
    const response = await get(`/readings?room=${encodeURIComponent("x' OR '1'='1")}`, cookie);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
  });
  test("T2: catatan tampil sebagai teks, bukan HTML", async (context) => {
    const { get, post, login } = await start(context);
    const { cookie } = await login("nina");
    await post("/readings", { room: "teras", celsius: 20, note: "<script>alert(1)</script>" }, { cookie });
    const html = await (await get("/")).text();
    assert.equal(html.includes("<script>"), false);
    assert.match(html, /&lt;script&gt;/);
  });
  test("T3: kata sandi tidak tersimpan apa adanya", async (context) => {
    const { db } = await start(context);
    for (const { name, password } of db.prepare("SELECT name, password FROM users").all()) {
      assert.equal(password.includes(`${name}-latihan`), false, `kata sandi ${name} masih terbaca`);
    }
  });
  test("T4: nomor sesi tidak bisa ditebak", async (context) => {
    const { login } = await start(context);
    const first = (await login("nina")).cookie.slice("sid=".length);
    const second = (await login("nina")).cookie.slice("sid=".length);
    assert.ok(first.length >= 32, "token minimal 32 karakter");
    assert.notEqual(first, second);
  });
  test("T5: cookie sesi memakai HttpOnly dan SameSite", async (context) => {
    const { login } = await start(context);
    const { header } = await login("nina");
    assert.match(header, /;\s*HttpOnly/i);
    assert.match(header, /;\s*SameSite=(Lax|Strict)/i);
  });
  test("T6: percobaan masuk dibatasi setelah lima kegagalan", async (context) => {
    const { post, login } = await start(context);
    for (let attempt = 1; attempt <= 5; attempt += 1) {
      assert.equal((await post("/login", { name: "nina", password: "salah" })).status, 401);
    }
    assert.equal((await post("/login", { name: "nina", password: "nina-latihan" })).status, 429);
    await login("eka");
  });
  test("T7: perangkat orang lain dijawab 404", async (context) => {
    const { get, login } = await start(context);
    const { cookie } = await login("nina");
    assert.equal((await get("/devices/2", cookie)).status, 404);
  });
  test("T8: daftar pengguna khusus admin dan tanpa kata sandi", async (context) => {
    const { get, login } = await start(context);
    assert.equal((await get("/admin/users", (await login("nina")).cookie)).status, 403);
    const users = await (await get("/admin/users", (await login("admin")).cookie)).json();
    assert.deepEqual(users.map((user) => Object.keys(user).sort()), Array(3).fill(["id", "name", "role"]));
  });
  test("T9: galat server tidak membocorkan detail", async (context) => {
    const { db, get, login } = await start(context);
    const { cookie } = await login("nina");
    db.exec("DROP TABLE readings");
    const response = await get("/readings?room=kamar", cookie);
    assert.equal(response.status, 500);
    assert.doesNotMatch(await response.text(), /readings|SQL|stack|\.mjs/i);
  });
  test("T10: data salah dijawab 400 dan data terlalu besar 413", async (context) => {
    const { db, post, login } = await start(context);
    const { cookie } = await login("nina");
    for (const body of ["{rusak", "null", { room: "teras", celsius: "28" }, { room: "teras", celsius: 900 }, { celsius: 20 }]) {
      assert.equal((await post("/readings", body, { cookie })).status, 400, JSON.stringify(body));
    }
    const large = { room: "teras", celsius: 20, note: "a".repeat(20_000) };
    assert.equal((await post("/readings", large, { cookie })).status, 413);
    assert.equal(db.prepare("SELECT COUNT(*) AS total FROM readings").get().total, 2);
  });
  test("T11: perubahan dari situs lain ditolak", async (context) => {
    const { post, login } = await start(context);
    const { cookie } = await login("nina");
    const reading = { room: "teras", celsius: 20, note: "" };
    assert.equal((await post("/readings", reading, { cookie, from: "https://lain.test" })).status, 403);
    assert.equal((await post("/readings", reading, { cookie, from: null })).status, 403);
  });
}
