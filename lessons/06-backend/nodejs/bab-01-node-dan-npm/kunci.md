# Kunci Bab 1. Node.js dan npm

[Kembali ke materi](materi.md)

## Level 1

```js
const nama = process.argv.slice(2).join(" ") || "Tamu";
console.log(`Halo, ${nama}!`);
```

Tanpa argumen, `join` menghasilkan string kosong, dan `"" || "Tamu"` menghasilkan `"Tamu"`.

## Level 2

```js
const TARIF = { mahasiswa: 1000, dosen: 500 };
const [teksHari, jenis = "mahasiswa"] = process.argv.slice(2);
const hari = Number(teksHari);

if (teksHari === undefined || !Number.isInteger(hari) || hari < 0 || !(jenis in TARIF)) {
  console.error("Cara pakai: node 02-denda.mjs <hari> [mahasiswa|dosen]");
  process.exit(1);
}

console.log(`Denda: Rp${Math.min(hari * TARIF[jenis], 20000)}`);
```

Tabel tarif di objek membuat menambah jenis anggota cukup satu baris. `jenis in TARIF` memeriksa apakah
kunci itu ada. Kenapa `teksHari === undefined` dicek terpisah: `Number(undefined)` adalah `NaN`, sudah
ditolak `isInteger`, tapi pengecekan eksplisit membuat maksudnya jelas.

## Level 3

`package.json` minimal:

```json
{
  "name": "03-proyek",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "mulai": "node index.mjs"
  },
  "dependencies": {
    "dayjs": "^1.11.13"
  }
}
```

```js
import dayjs from "dayjs";
console.log(dayjs().add(7, "day").format("DD/MM/YYYY"));
```

`package-lock.json` mencatat versi persis setiap paket dan sub-paketnya. Di-commit supaya semua orang (dan
server) memasang versi yang sama persis. `node_modules` tidak di-commit karena besar dan bisa dibuat ulang
kapan saja dari kedua file itu.
