# Bab 1. Node.js dan npm

> Prasyarat: [Kelas JavaScript](../../../level-1-dasar-web/kelas-javascript/README.md) (minimal bab 1–8 dan 13–15).
> Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Di Kelas JavaScript, Node dipakai untuk menjalankan latihan. Di kelas ini Node dipakai untuk tujuan
utamanya: menjalankan **server**, program yang terus menyala dan melayani permintaan dari browser, HP,
atau program lain.

## 1.1 Persiapan kelas ini (sekali saja)

1. Cek versi: `node --version` minimal **v22.9**. Kalau lebih rendah, pasang versi LTS terbaru dari
   nodejs.org.
2. Masuk ke folder kelas dan pasang paket yang dipakai seluruh kelas:

   ```bash
   cd level-2-backend-nodejs/kelas-node
   npm install
   ```

3. Salin `.env.example` menjadi `.env`. Isinya dipakai mulai bab 2.

`npm install` membaca [`package.json`](../package.json) lalu mengunduh paket ke folder `node_modules/`.
Folder itu besar dan **tidak di-commit** (ada di `.gitignore`): siapa pun bisa membuatnya ulang dengan
`npm install`.

## 1.2 Program Node pertama

Kode: `contoh/01-halo.mjs`

```js
console.log("Halo dari Node.js", process.version);
console.log("Argumen:", process.argv.slice(2));
console.log("Folder kerja:", process.cwd() === import.meta.dirname ? "folder contoh" : "folder lain");
```

### Hasilnya (`node 01-halo.mjs buku 3` dari folder contoh)

```
Halo dari Node.js v22.23.4
Argumen: [ 'buku', '3' ]
Folder kerja: folder contoh
```

| Kode | Arti |
|---|---|
| `process` | Objek bawaan Node berisi informasi tentang program yang sedang berjalan |
| `process.argv` | Argumen dari terminal. Indeks 0 dan 1 adalah path `node` dan path file, jadi argumenmu mulai dari indeks 2. |
| `import.meta.dirname` | Folder tempat file ini berada |

## 1.3 Argumen, validasi, dan kode keluar

Kode: `contoh/02-hitung.mjs`

```js
// node 02-hitung.mjs 3 1000  ->  denda 3 hari x Rp1000
const [hari, tarif] = process.argv.slice(2).map(Number);

if (!Number.isInteger(hari) || !Number.isInteger(tarif)) {
  console.error("Cara pakai: node 02-hitung.mjs <hari> <tarif>");
  process.exit(1);           // kode keluar selain 0 = gagal
}

console.log(`Denda: Rp${hari * tarif}`);
```

### Hasilnya

```
Denda: Rp3000
kode keluar: 0
kode keluar: 1
Cara pakai: node 02-hitung.mjs <hari> <tarif>
```

- `console.error` menulis ke jalur error, terpisah dari output biasa.
- `process.exit(1)`: kode keluar **0 berarti berhasil**, selain 0 berarti gagal. Program lain (misalnya
  sistem CI di Kelas Expert) membaca kode ini untuk tahu program berhasil atau tidak.
- `$?` di terminal menampilkan kode keluar perintah terakhir.

## 1.4 Modul bawaan dan modul sendiri

Kode: `contoh/denda.mjs` dan `contoh/03-pakai-modul.mjs`

```js
import { hitungDenda } from "./denda.mjs";
import os from "node:os";

console.log(hitungDenda(4));
console.log("Sistem operasi:", os.platform() === "darwin" ? "macOS" : os.platform());
```

### Hasilnya

```
4000
Sistem operasi: linux
```

| Jenis import | Contoh | Dari mana |
|---|---|---|
| Modul bawaan Node | `"node:os"`, `"node:fs/promises"`, `"node:path"` | Sudah ada di Node. Awalan `node:` membuatnya jelas. |
| Modul sendiri | `"./denda.mjs"` | File di proyekmu (Kelas JavaScript bab 15) |
| Paket npm | `"express"`, `"pg"` | Diunduh ke `node_modules` oleh `npm install` |

## 1.5 `package.json` dan npm

Buka [`package.json`](../package.json) kelas ini:

| Bagian | Arti |
|---|---|
| `"type": "module"` | Semua file `.js` di folder ini memakai `import`/`export`. Karena itu ekstensi `.mjs` di kelas ini sebenarnya tidak wajib, tapi tetap dipakai supaya jelas. |
| `"scripts"` | Perintah singkat. `npm run uji` menjalankan `node --env-file-if-exists=.env --test`. |
| `"dependencies"` | Paket yang dibutuhkan beserta versinya. `^5.1.0` artinya "versi 5 apa pun yang ≥ 5.1.0". |

Perintah npm yang paling sering:

| Perintah | Arti |
|---|---|
| `npm install` | Pasang semua paket di `package.json` |
| `npm install nama-paket` | Tambah paket baru, otomatis tercatat di `package.json` |
| `npm run nama-script` | Jalankan script |
| `npm init -y` | Buat `package.json` baru untuk proyek sendiri |

`package-lock.json` mencatat versi **persis** setiap paket. File itu di-commit, supaya semua orang memasang
versi yang sama.

## Kesalahan umum

- Menjalankan `npm install` di folder yang salah, sehingga muncul `node_modules` di tempat aneh.
- Meng-commit `node_modules`.
- Lupa `node:` atau `./` di import: `import x from "denda.mjs"` dicari sebagai paket npm.
- Mengabaikan kode keluar: program gagal tapi tetap `exit 0`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `kelas-node`:

```bash
npm run uji -- bab-01-node-dan-npm/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/02-hitung.mjs`. Jalankan dengan argumen benar dan salah, lalu cek kode keluarnya dengan `echo $?`.

**Selesai kalau:**
- [ ] Kode keluar 0 untuk argumen benar dan 1 untuk argumen salah.

### Level 1: Sapa dari terminal

File: [`latihan/01-sapa.mjs`](latihan/01-sapa.mjs), [`latihan/01-sapa.test.mjs`](latihan/01-sapa.test.mjs)

Program menerima nama dari argumen dan mencetak `Halo, <nama>!`. Kalau beberapa kata diberikan (`node 01-sapa.mjs Sari Wulandari`), gabungkan dengan spasi. Tanpa argumen, cetak `Halo, Tamu!`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Kalkulator denda dengan kode keluar

File: [`latihan/02-denda.mjs`](latihan/02-denda.mjs), [`latihan/02-denda.test.mjs`](latihan/02-denda.test.mjs)

`node 02-denda.mjs <hari> [jenis]`. `jenis` boleh `mahasiswa` (bawaan, Rp1.000/hari) atau `dosen` (Rp500/hari), maksimal Rp20.000. Cetak `Denda: Rp5000`. Kalau `hari` bukan bilangan bulat ≥ 0, atau `jenis` tidak dikenal, cetak pesan ke `console.error` dan keluar dengan kode 1.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Proyek npm sendiri

File: [`latihan/03-proyek/README.md`](latihan/03-proyek/README.md)

Di folder `latihan/03-proyek/`, buat proyek Node baru dari nol: `npm init -y`, tambahkan `"type": "module"`, pasang satu paket (misalnya `npm install dayjs`), buat `index.mjs` yang memakai paket itu untuk mencetak tanggal jatuh tempo 7 hari dari sekarang, dan tambahkan script `"mulai"` sehingga `npm run mulai` menjalankannya. Tulis di README ini: apa isi `package-lock.json`, kenapa di-commit, dan kenapa `node_modules` tidak.

**Selesai kalau:**
- [ ] `npm run mulai` mencetak tanggal jatuh tempo.
- [ ] `node_modules` tidak ikut di-commit (tambahkan `.gitignore`).

## Ringkasan

- Node menjalankan JavaScript di luar browser. `process.argv`, `process.exit(kode)`.
- Tiga sumber import: bawaan (`node:`), sendiri (`./`), paket npm.
- `package.json`: scripts dan dependencies. `npm install` sekali per proyek.

Berikutnya: [Bab 2. File, path, dan environment](../bab-02-file-path-dan-env/materi.md)
