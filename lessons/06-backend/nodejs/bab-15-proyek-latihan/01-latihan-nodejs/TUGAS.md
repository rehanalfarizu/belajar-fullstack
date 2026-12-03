# TUGAS — Latihan Node.js

## Hasil Akhir yang Diharapkan

Setelah selesai, kamu akan punya:

1. Sepuluh skrip Node.js yang jalan dari terminal, memakai modul bawaan (`fs`, `path`, `os`, `events`, `stream`, `child_process`) dan modul buatanmu sendiri.
2. Satu project kecil dengan `package.json` buatanmu, lengkap dengan `scripts` dan dependency.
3. Pemahaman kapan pakai CommonJS (`require`) dan kapan ES Modules (`import`).

---

## Daftar Soal

| No | Soal | File yang kamu edit | Estimasi |
| --- | --- | --- | --- |
| 01 | [Variabel dan Modul](soal/01-variabel-dan-modul.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/01-variabel-dan-modul.mjs` (plus `data.txt` buatanmu) | 30-45 menit |
| 02 | [Modul dan Require](soal/02-modul-dan-import.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/02-modul-dan-import.mjs` (plus `calculator.js` dan `greeting.js` buatanmu) | 45 menit |
| 03 | [Control Flow](soal/03-control-flow.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/03-control-flow.mjs` | 45 menit |
| 04 | [Package.json & npm](soal/04-package-json.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/04-package-json.mjs` (berisi langkah). Project-nya dibuat di folder baru, misalnya `progress/workspace/03-backend/minggu-08/projectku/` | 60 menit |
| 05 | [Module System](soal/05-module-system.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/05-module-system.mjs` (lembar kerja berisi `TODO(human)`). Folder `05-modules/` berisi `math.js`, `utils.js`, `index.js` kamu buat sendiri di folder kerjamu, bukan di repo | 60 menit |
| 06 | [Event Emitter](soal/06-event-emitter.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/06-event-emitter.mjs` | 60 menit |
| 07 | [Streams](soal/07-streams.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/07-streams.mjs` | 60-90 menit |
| 08 | [Buffer & Binary](soal/08-buffer-binary.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/08-buffer-binary.mjs` | 45-60 menit |
| 09 | [Child Process](soal/09-child-process.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/09-child-process.mjs` (plus `worker.js` buatanmu) | 60 menit |
| 10 | [OS & Path](soal/10-os-path.md) | `lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs/code/10-os-path.mjs` | 45 menit |

Estimasi di atas perkiraan, karena soal di folder ini tidak mencantumkan waktu.

**Penting soal 08, 09, dan 10:** bagian atas berkas awal latihan berisi demo yang sudah jalan (supaya kamu bisa melihat
contoh output). Jangan cuma menjalankannya. Tugas aslimu ada di `TODO(human)` dan di bagian "Cara mengumpulkan hasil" soal:
soal 08 minta fungsi `gambarKeBase64`, soal 09 minta `worker.js` + `fork`, soal 10 minta path builder dan
`system-report.js` (JSON). Kerjakan bagian itu dari nol.

Kalau macet total, ada `solusi-jangan-dibuka-dulu.md` di folder ini. Baca aturannya di bagian atas file itu dulu.

### Di mana menulis kodenya?

Ikuti aturan [progress/workspace](../../../../../progress/workspace/README.md): buat folder seperti
`progress/workspace/03-backend/minggu-08/`, salin kode awal ke sana dengan nama file yang sama, lalu kerjakan di salinan. File pendukung (`data.txt`,
`calculator.js`, `worker.js`) ditaruh di folder yang sama.

---

## Langkah Pengerjaan (untuk setiap soal)

1. **Baca soal**, terutama "Persyaratan"/"Syarat" dan "Keluaran yang diharapkan".
2. **Tutup soalnya.** Tulis di jurnal: modul bawaan apa yang dipakai, dan urutan langkahnya dalam bahasa biasa.
3. **Tebak output**, lalu kerjakan `TODO` satu per satu. Jalankan `node` setelah setiap `TODO`.
4. **Bandingkan dengan Keluaran yang diharapkan.** Angka yang tergantung komputer (jumlah CPU, nama user, RAM) boleh beda, formatnya harus sama.
5. **Coba rusak.** Ganti nama file yang dibaca jadi file yang tidak ada, kirim argumen salah, matikan listener. Lihat apa yang terjadi dan catat.

---

## Petunjuk Kalau Macet

### Tingkat 1 — cek "di mana" dan "apa"

- `ENOENT: no such file or directory`? Cetak path-nya dulu: `console.log(pathYangDibaca)`. Lalu cek
  dengan `ls`. Ingat: `__dirname` adalah folder file `.js`, sedangkan `process.cwd()` adalah folder
  tempat kamu mengetik `node`. Keduanya sering beda.
- `Cannot find module './calculator'`? Path `require` relatif terhadap file yang memanggil, bukan terhadap terminal.
- Hasil `fs.readFileSync` aneh (`<Buffer ...>`)? Kamu lupa encoding atau `.toString()`.

### Tingkat 2 — perkecil masalah

- Event emitter tidak terpanggil? Cek urutan: `on` harus dipasang **sebelum** `emit`.
- Stream: mulai dari membaca file kecil dan cetak panjang setiap chunk. Setelah itu baru `pipe`.
- Child process: jalankan dulu perintahnya langsung di terminal. Kalau di terminal saja gagal, masalahnya bukan di Node.
- ES Modules error `Cannot use import statement outside a module`? Bandingkan ekstensi file (`.mjs`
  vs `.js`) dan isi `"type"` di `package.json` terdekat.

### Tingkat 3 — dokumentasi resmi

Semua modul bawaan ada di [nodejs.org/api](https://nodejs.org/api/). Baca bagian modul yang kamu pakai:
[fs](https://nodejs.org/api/fs.html), [path](https://nodejs.org/api/path.html),
[os](https://nodejs.org/api/os.html), [events](https://nodejs.org/api/events.html),
[stream](https://nodejs.org/api/stream.html), [buffer](https://nodejs.org/api/buffer.html),
[child_process](https://nodejs.org/api/child_process.html),
[modules](https://nodejs.org/api/modules.html). Untuk npm: [docs.npmjs.com](https://docs.npmjs.com/).

### Tingkat 4 — tulis pertanyaannya

Di jurnal: perintah yang kamu jalankan, output lengkap (copy errornya), dan dua dugaan yang sudah kamu coba.

---

## Cara Mengecek Hasil Sendiri

Jalankan dari folder latihan ini (ganti path kalau kamu kerja di `progress/workspace/`):

```bash
cd lessons/06-backend/nodejs/bab-15-proyek-latihan/01-latihan-nodejs
node code/01-variabel-dan-modul.mjs
node code/03-control-flow.mjs
```

Yang harus terjadi:

- Soal 01-03: output sama formatnya dengan "Keluaran yang diharapkan" di soal. Rata-rata IPK di soal 03 bisa
  kamu hitung manual di kalkulator untuk dicocokkan.
- Soal 04: di folder project-mu, `npm run dev` menjalankan server dengan nodemon, `npm ls` menampilkan
  dependency yang benar, dan `nodemon` ada di `devDependencies`, bukan `dependencies`.
  **Jalankan `npm init -y` di folder project dulu.** Kalau tidak, npm akan mencari `package.json` ke
  folder induk dan menambah dependency ke `package.json` root repo.
- Soal 05: `node index.js` jalan untuk versi CommonJS, dan `node index.mjs` jalan untuk versi ES Modules.
- Soal 06: setiap `emit` memicu semua listener; listener `once` hanya terpanggil sekali. Cek dengan `listenerCount()`.
- Soal 07: setelah copy dengan stream, bandingkan isi file:

  ```bash
  cmp file-asli.txt file-copy.txt && echo SAMA
  ```

  Untuk file gzip, cek dengan `gunzip -c file.txt.gz | cmp - file.txt && echo SAMA`.

- Soal 08: base64 hasil fungsimu bisa didekode balik jadi isi yang sama. Bandingkan dengan perintah
  `base64 -i gambar.png` di terminal (macOS) atau `base64 gambar.png` (Linux).
- Soal 09: pesan dari main sampai ke worker, dan balasan worker tercetak di main. Exit code tercetak `0`.
- Soal 10: taruh reporter JSON-mu di skrip sendiri (misalnya `system-report.js`) yang hanya mencetak
  JSON. Lalu `node system-report.js > info.json` dan
  `node -e "JSON.parse(require('fs').readFileSync('info.json','utf8'))"` harus jalan tanpa error.

---

## Tentang `contoh/`

Folder ini tidak punya `contoh/`. Pembandingmu adalah Keluaran yang diharapkan di soal, dokumentasi Node.js, dan
perintah terminal (`cmp`, `base64`, `ls`) yang bisa memastikan hasilmu benar.
