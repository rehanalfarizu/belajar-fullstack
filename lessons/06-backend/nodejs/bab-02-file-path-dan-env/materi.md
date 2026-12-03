# Bab 2. File, Path, dan Environment

> Prasyarat: [Bab 1](../bab-01-node-dan-npm/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Server membaca konfigurasi, menulis log, dan menyimpan unggahan. Bab ini tentang tiga alat dasarnya:
`fs` (file), `path` (alamat file), dan `process.env` (pengaturan dari luar kode).

## 2.1 Membaca dan menulis file

Kode: `contoh/01-baca-tulis.mjs` dan `contoh/buku.json`

```js
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const lokasi = path.join(import.meta.dirname, "buku.json");
console.log(path.basename(lokasi), path.extname(lokasi));

const teks = await readFile(lokasi, "utf8");
const buku = JSON.parse(teks);
const tersedia = buku.filter((b) => b.stok > 0).map((b) => b.judul);
console.log("Tersedia:", tersedia);

const laporan = path.join(import.meta.dirname, "laporan.txt");
await writeFile(laporan, `Tersedia ${tersedia.length} dari ${buku.length} judul\n`);
console.log(await readFile(laporan, "utf8"));
```

### Hasilnya

```
buku.json .json
Tersedia: [ 'Laskar Pelangi', 'Bumi Manusia' ]
Tersedia 2 dari 3 judul
```

| Kode | Arti |
|---|---|
| `import { readFile, writeFile } from "node:fs/promises"` | Versi `fs` yang memakai Promise, jadi bisa `await` |
| `await` di luar fungsi | Di modul (`.mjs`), `await` boleh di tingkat atas file |
| `readFile(lokasi, "utf8")` | Baca sebagai teks. Tanpa `"utf8"`, hasilnya data mentah (*Buffer*). |
| `writeFile(lokasi, teks)` | Tulis, menimpa isi lama. Untuk menambah di akhir: `appendFile`. |
| `path.join(a, b)` | Gabungkan bagian path dengan pemisah yang benar di Windows (`\`) maupun Mac/Linux (`/`) |
| `import.meta.dirname` | Folder file ini. Dengan begitu path benar dari folder mana pun programnya dijalankan. |

## 2.2 Menangani file yang tidak ada

Kode: `contoh/02-file-hilang.mjs`

```js
import { readFile } from "node:fs/promises";

try {
  await readFile("tidak-ada.json", "utf8");
} catch (error) {
  console.log(error.code);
  console.log(error.code === "ENOENT" ? "File tidak ditemukan" : "Error lain");
}
```

### Hasilnya

```
ENOENT
File tidak ditemukan
```

Error dari `fs` punya `code`. Yang paling sering: `ENOENT` (tidak ada), `EACCES` (tidak punya izin),
`EISDIR` (ternyata folder). Tangani yang kamu tahu cara menanganinya, lempar ulang sisanya.

## 2.3 Environment variable dan `.env`

Kode: `contoh/03-env.mjs` dan `contoh/contoh.env`

```js
const port = Number(process.env.PORT ?? 3000);
const rahasia = process.env.JWT_SECRET;

console.log("Port:", port);
console.log("Rahasia terisi?", Boolean(rahasia));
```

### Hasilnya

```
--- tanpa .env:
Port: 3000
Rahasia terisi? false
--- dengan --env-file=contoh.env:
Port: 4000
Rahasia terisi? true
```

**Environment variable** adalah pengaturan yang diberikan dari luar program. Kode yang sama berjalan di
laptop dengan database lokal, dan di server dengan database produksi, hanya dengan mengganti nilainya.

| Kode | Arti |
|---|---|
| `process.env.PORT` | Baca variabel. Selalu string, atau `undefined` kalau tidak ada. |
| `?? 3000` | Nilai cadangan kalau `undefined` (*nullish coalescing*) |
| `node --env-file=.env` | Isi `process.env` dari file `.env` (fitur bawaan Node 20.6+) |
| `--env-file-if-exists` | Sama, tapi tidak error kalau file tidak ada. Dipakai di `npm run uji`. |

**Aturan keras:** rahasia (password database, kunci API, `JWT_SECRET`) **tidak pernah** ditulis di kode dan
**tidak pernah** di-commit. Simpan di `.env`, masukkan `.env` ke `.gitignore`, dan sediakan `.env.example`
tanpa nilai rahasia. Banyak kebocoran data terjadi karena satu `.env` ter-commit ke GitHub publik.

(File `contoh.env` di folder contoh ini sengaja di-commit dan diberi nama lain, karena isinya contoh, bukan rahasia.)

## Kesalahan umum

- Path relatif seperti `"buku.json"` yang dihitung dari folder **tempat perintah dijalankan**, bukan
  folder file. Pakai `import.meta.dirname`.
- Lupa `"utf8"`, lalu mencetak `<Buffer 5b 0a ...>`.
- Lupa `await`, lalu `JSON.parse(Promise)` error.
- Membaca `process.env.PORT` lalu menjumlahkannya tanpa `Number()`.
- Rahasia ditulis langsung di kode.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-02-file-path-dan-env/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/01-baca-tulis.mjs`. Jalankan dari folder repo (bukan folder contoh) dan pastikan tetap jalan.

**Selesai kalau:**
- [ ] Jalan dari folder mana pun berkat `import.meta.dirname`.

### Level 1: Ringkasan katalog dari file

File: [`latihan/01-ringkas.mjs`](latihan/01-ringkas.mjs), [`latihan/01-ringkas.test.mjs`](latihan/01-ringkas.test.mjs), [`latihan/data-buku.json`](latihan/data-buku.json)

Export fungsi async `ringkasKatalog(lokasiFile)` yang membaca file JSON berisi array buku `{ judul, stok }` dan mengembalikan `{ judul: <jumlah judul>, stok: <total stok>, habis: [<judul stok 0>] }`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Penyimpanan catatan di file JSON

File: [`latihan/02-catatan.mjs`](latihan/02-catatan.mjs), [`latihan/02-catatan.test.mjs`](latihan/02-catatan.test.mjs)

Export `muat(lokasi)` yang mengembalikan array catatan dari file JSON, atau `[]` kalau file belum ada (`ENOENT`). Error lain dilempar ulang. Export juga `tambah(lokasi, teks)` yang memuat, menambah `{ teks, waktu: new Date().toISOString() }`, menyimpan dengan `JSON.stringify(data, null, 2)`, lalu mengembalikan jumlah catatan.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Konfigurasi yang divalidasi

File: [`latihan/03-konfigurasi.mjs`](latihan/03-konfigurasi.mjs), [`latihan/03-konfigurasi.test.mjs`](latihan/03-konfigurasi.test.mjs)

Export `bacaKonfigurasi(env)` yang menerima objek seperti `process.env` dan mengembalikan `{ port, databaseUrl, jwtSecret, mode }`. Aturan: `PORT` bawaan 3000, harus bilangan bulat 1–65535; `DATABASE_URL` wajib dan diawali `postgres://`; `JWT_SECRET` wajib, minimal 16 karakter; `NODE_ENV` bawaan `"development"`. Kalau ada yang salah, lempar **satu** `Error` yang pesannya menyebut **semua** nama variabel yang salah (supaya tidak perlu bolak-balik memperbaiki satu per satu).

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `fs/promises` + `await` untuk file, `path.join` + `import.meta.dirname` untuk alamatnya.
- Tangani `error.code` yang kamu kenal.
- Pengaturan dan rahasia lewat `process.env` dan `.env` yang tidak di-commit.

Berikutnya: [Bab 3. HTTP tanpa framework](../bab-03-http-tanpa-framework/materi.md)
