# Node.js, Modul, dan npm: JavaScript di Luar Browser

> Waktu baca: 25 menit. Prasyarat: semua topik JavaScript Fase 2, terutama
> [async dan await](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/08-async-dan-await/teori.md).

## Kenapa ini penting

Di Fase 2, sebagian kodemu sudah berjalan dengan `node nama-file.js`. Di Fase 3, Node menjadi
**server**: program yang terus berjalan, menerima permintaan dari browser atau aplikasi lain,
membaca database, dan mengirim jawaban. API yang kamu buat untuk proyek portofolio berjalan di
Node.

Sebelum masuk ke Express, kamu perlu paham tiga hal yang membedakan Node dari JavaScript di
browser: apa yang tersedia dan tidak, cara memecah kode menjadi banyak file (modul), dan cara
memakai kode orang lain (npm).

## Node.js itu apa?

Node.js adalah program yang **menjalankan JavaScript di luar browser**, di laptopmu atau di
server. Bahasanya sama. Lingkungannya berbeda:

| | Browser | Node.js |
|---|---|---|
| `window`, `document`, DOM | Ada | **Tidak ada** |
| `localStorage` | Ada | Tidak ada |
| Membaca/menulis file di komputer | Tidak boleh | Boleh (`fs`) |
| Membuka port dan menerima request | Tidak bisa | Bisa (`http`, Express) |
| Variabel lingkungan | Tidak ada | `process.env` |
| Argumen terminal | Tidak ada | `process.argv` |

Kalau kamu menulis `document.querySelector` di file Node, hasilnya
`ReferenceError: document is not defined`. Itu bukan bug Node; di server memang tidak ada halaman.

## Modul: memecah kode menjadi beberapa file

Satu file berisi 800 baris sulit dibaca dan diuji. Node memungkinkan setiap file menjadi
**modul** yang mengekspor sebagian isinya.

### CommonJS: `require` dan `module.exports`

Gaya yang dipakai di latihan repo ini.

```javascript
// hitung.js
const TARIF_PAJAK = 0.11;

function hitungPajak(subtotal) {
  return subtotal * TARIF_PAJAK;
}

function hitungTotal(subtotal) {
  return subtotal + hitungPajak(subtotal);
}

module.exports = { hitungPajak, hitungTotal };
```

```javascript
// index.js
const { hitungTotal } = require("./hitung"); // ./ = file buatan sendiri
console.log(hitungTotal(100000)); // 111000
```

- Yang **tidak** diekspor tetap privat. `TARIF_PAJAK` tidak bisa diakses dari `index.js`.
- `./hitung` (dengan titik-garis miring) = file buatanmu. Tanpa `./`, Node mencari modul bawaan
  atau paket dari `node_modules`.
- File yang tidak ditemukan menghasilkan error dengan kode `MODULE_NOT_FOUND`.

### ES Modules: `import` dan `export`

Gaya modern, dipakai React (Vite) dan semakin banyak proyek Node.

```javascript
// util.js
export function sapa(nama) {
  return `Halo ${nama}`;
}
export default 42;

// main.js
import angka, { sapa } from "./util.js";
```

Di Node, gaya ini aktif kalau `package.json` berisi `"type": "module"` atau file berakhiran
`.mjs`. Perbedaan yang sering menjebak: di ES Modules **ekstensi file wajib ditulis**
(`./util.js`, bukan `./util`).

Jangan mencampur kedua gaya dalam satu proyek. Ikuti gaya yang sudah dipakai proyeknya.

## Modul bawaan

Node punya modul bawaan, sebaiknya ditulis dengan awalan `node:` supaya jelas:

```javascript
const path = require("node:path");
const fs = require("node:fs/promises");

path.join("data", "produk.json"); // "data/produk.json" (memakai \ di Windows)

async function bacaProduk() {
  const teks = await fs.readFile("data/produk.json", "utf8"); // isi file: teks
  return JSON.parse(teks);
}
```

Membaca file bersifat asinkron, jadi pakai `await`. Kalau file tidak ada, error yang dilempar
punya `code` bernilai `ENOENT` (*Error NO ENTry*). Kamu akan sering melihat kode ini.

## npm: memakai kode orang lain

**npm** (*Node Package Manager*) mengunduh paket buatan orang lain, misalnya Express atau `pg`.

```bash
npm init -y            # buat package.json
npm install express    # tambah ke dependencies
npm install -D nodemon # tambah ke devDependencies (hanya untuk pengembangan)
npm run dev            # jalankan script bernama "dev"
```

### `package.json`

```json
{
  "name": "api-catatan",
  "version": "1.0.0",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "test": "node --test"
  },
  "dependencies": {
    "express": "^4.21.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.0"
  }
}
```

| Bagian | Isi |
|---|---|
| `scripts` | Perintah pendek: `npm start`, `npm run dev`, `npm test` |
| `dependencies` | Paket yang dibutuhkan saat aplikasi berjalan |
| `devDependencies` | Paket hanya untuk pengembangan: nodemon, ESLint, alat tes |
| `^4.21.2` | Boleh versi 4.x yang lebih baru, tapi tidak boleh 5.x |

### `node_modules` dan `package-lock.json`

- `node_modules/` berisi semua paket yang terunduh. Ukurannya besar dan **tidak** masuk Git.
  Siapa pun bisa membuatnya ulang dengan `npm install`.
- `package-lock.json` mencatat **versi persis** setiap paket. File ini **masuk** Git, supaya
  semua anggota tim dan server memakai versi yang sama.

## Konfigurasi lewat variabel lingkungan

Password database, port, dan kunci rahasia **tidak** ditulis langsung di kode:

```javascript
const PORT = process.env.PORT ?? 3000;
const DATABASE_URL = process.env.DATABASE_URL;
```

Nilainya diberikan dari luar, misalnya `PORT=4000 node index.js`, atau lewat file `.env`
(dibaca dengan paket `dotenv` atau opsi `node --env-file=.env` di Node versi baru). Ingat, nilai
dari `process.env` selalu **teks**, jadi `Number(process.env.PORT)` kalau butuh angka.

File `.env` tidak boleh masuk Git. Sediakan `.env.example` berisi nama variabelnya saja.

## Kesalahan umum

- **Memakai `document` atau `window` di Node.**
- **Lupa `module.exports`**, lalu `require` menghasilkan objek kosong.
- **Lupa `./`** saat me-`require` file sendiri, atau lupa ekstensi di ES Modules.
- **Meng-commit `node_modules` atau `.env`.**
- **Menulis password langsung di kode.**
- **`fs.readFileSync` di dalam server** untuk setiap request. Versi sinkron menghentikan seluruh
  server selama membaca file; pakai versi `promises` dengan `await`.

## Ringkasan

- Node = JavaScript di luar browser: tanpa DOM, tapi bisa membaca file, membuka port, membaca env.
- Modul: `module.exports` + `require` (CommonJS), atau `export` + `import` (ES Modules).
- Modul bawaan dengan awalan `node:`; operasi file pakai `fs/promises` + `await`.
- `package.json`: scripts, dependencies, devDependencies. `node_modules` tidak masuk Git,
  `package-lock.json` masuk.
- Rahasia dan konfigurasi lewat `process.env`, bukan ditulis di kode.

## Lanjut

- Praktikum: [variabel dan modul](../../../materi-praktikum/01-latihan-nodejs/soal/01-variabel-dan-modul.md),
  [modul dan require](../../../materi-praktikum/01-latihan-nodejs/soal/02-modul-dan-require.md),
  [control flow](../../../materi-praktikum/01-latihan-nodejs/soal/03-control-flow.md), dan
  [module system](../../../materi-praktikum/01-latihan-nodejs/soal/05-module-system.md).
- Topik berikutnya: [HTTP dan REST](../../02-express-rest-api/01-http-dan-rest/teori.md).
