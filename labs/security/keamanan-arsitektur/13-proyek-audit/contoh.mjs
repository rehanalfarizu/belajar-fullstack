// Membuktikan satu celah: pengguna biasa membuka daftar khusus admin.
// Pemakaian: node contoh.mjs [berkas aplikasi]. Tanpa berkas, memakai kode awal bab ini.
import { once } from "node:events";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const target = process.argv[2]
  ? pathToFileURL(resolve(process.argv[2])).href
  : new URL("./latihan.mjs", import.meta.url).href;
const { createApp } = await import(target);

const { server } = createApp();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}`;

const login = await fetch(`${base}/login`, {
  method: "POST",
  headers: { origin: "http://localhost:3013" },
  body: JSON.stringify({ name: "nina", password: "nina-latihan" }),
});
const cookie = login.headers.get("set-cookie").split(";")[0];

const response = await fetch(`${base}/admin/users`, { headers: { cookie } });
console.log("Status:", response.status);
console.log("Isi   :", await response.text());

server.closeAllConnections();
server.close();
