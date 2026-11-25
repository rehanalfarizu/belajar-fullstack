# Soal Teori: Node.js, Modul, dan npm

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Browser atau Node?

Tentukan di mana kode ini bisa berjalan (browser, Node, atau keduanya):

a. `document.querySelector("#judul")`
b. `[1, 2, 3].map((n) => n * 2)`
c. `require("node:fs/promises")`
d. `localStorage.setItem("a", "1")`
e. `process.env.PORT`
f. `fetch("https://contoh.id/api")`

## Soal 2: Ekspor dan impor

```javascript
// diskon.js
const BATAS = 100000;
function diskonMember(total) {
  return total >= BATAS ? total * 0.1 : 0;
}
module.exports = { diskonMember };
```

```javascript
// index.js
const diskon = require("./diskon");
console.log(diskon.diskonMember(150000));
console.log(diskon.BATAS);
```

Apa output kedua baris? Kenapa baris kedua tidak menampilkan 100000?

## Soal 3: Temukan kesalahannya

```javascript
// index.js
const { hitungTotal } = require("hitung");
```

File `hitung.js` ada di folder yang sama. Program error `Cannot find module 'hitung'`. Kenapa?

## Soal 4: `dependencies` atau `devDependencies`?

a. `express`
b. `nodemon`
c. `pg` (driver PostgreSQL)
d. `eslint`
e. `bcrypt`

## Soal 5: Masuk Git atau tidak?

`package.json`, `package-lock.json`, `node_modules/`, `.env`, `.env.example`, `src/index.js`

## Soal 6: Versi

Apa arti `"express": "^4.21.2"`? Kalau Express merilis versi 4.22.0 dan 5.1.0, versi mana yang
bisa ikut terpasang saat `npm install` (tanpa lock file)?

## Soal 7: Variabel lingkungan

```javascript
const PORT = process.env.PORT || 3000;
console.log(PORT + 1);
```

Program dijalankan dengan `PORT=4000 node index.js`. Apa output-nya? Kenapa bukan 4001?
Perbaiki.

## Soal 8: File tidak ada

```javascript
const fs = require("node:fs/promises");

async function bacaKonfigurasi() {
  const teks = await fs.readFile("konfigurasi.json", "utf8");
  return JSON.parse(teks);
}
```

Sebutkan dua kemungkinan error dari fungsi ini dan bagaimana menanganinya supaya program
memakai konfigurasi bawaan `{ tema: "terang" }` kalau ada masalah.
