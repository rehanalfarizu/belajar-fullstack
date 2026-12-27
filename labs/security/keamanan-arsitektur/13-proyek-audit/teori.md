# Bab 13 · Proyek akhir: audit dan perbaiki aplikasi

**Setelah bab ini kamu bisa** memeriksa aplikasi kecil, membuktikan celahnya,
memperbaikinya, dan menjelaskan keputusanmu.

## Situasinya

Seorang teman membuat aplikasi pemantau suhu dan ingin memasangnya di internet. Semua
fiturnya bekerja. Kamu diminta memeriksanya lebih dulu.

Aplikasinya ada di berkas kerjamu, `13-proyek-audit.mjs`. Aplikasi ini **sengaja
rentan**. Jalankan hanya di laptopmu.

## Urutan kerja

```text
petakan ─► buktikan ─► nilai risiko ─► perbaiki satu ─► uji ulang ─► catat
                                            ▲                          │
                                            └──── celah berikutnya ────┘
```

Buktikan dulu sebelum memperbaiki. Tanpa bukti "sebelum", kamu tidak tahu apakah
perbaikanmu yang bekerja atau celahnya memang tidak pernah ada.

## Alamat yang tersedia

| Alamat | Kegunaan | Siapa yang seharusnya boleh |
|---|---|---|
| `GET /` | Halaman daftar suhu | Semua orang |
| `POST /login` | Masuk dengan `name` dan `password` | Semua orang |
| `GET /readings?room=kamar` | Cari suhu | Yang sudah masuk |
| `POST /readings` | Tambah `room`, `celsius`, `note` | Yang sudah masuk |
| `GET /devices/1` | Lihat perangkat | Pemiliknya dan admin |
| `GET /admin/users` | Daftar pengguna | Admin |

Akun latihan: `admin`, `nina`, dan `eka`. Kata sandinya nama ditambah `-latihan`,
misalnya `nina-latihan`. Perangkat 1 milik Nina dan perangkat 2 milik Eka.

## Contoh membuktikan satu celah

```js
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
```

Hasilnya pada aplikasi yang belum diperbaiki:

```text
Status: 200
Isi   : [{"id":1,"name":"admin","password":"admin-latihan","role":"admin"},{"id":2,"name":"nina","password":"nina-latihan","role":"pemilik"},{"id":3,"name":"eka","password":"eka-latihan","role":"pemilik"}]
```

Nina yang bukan admin menerima daftar pengguna lengkap dengan kata sandinya. Dalam
laporan, tulis langkahnya supaya orang lain bisa mengulanginya.

## Aturan etika

Teknik di modul ini hanya untuk aplikasi milikmu, atau yang pemiliknya memberi izin
tertulis. Mengakses sistem orang lain tanpa hak melanggar hukum. Di Indonesia, hal ini
diatur dalam UU ITE. Kalau menemukan celah secara tidak sengaja, berhenti, jangan
mengambil data, dan laporkan ke pengelolanya.

Lanjut ke [panduan proyek](latihan.md).
