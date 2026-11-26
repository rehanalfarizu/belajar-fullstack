# Bab 15. Proyek Latihan

> Prasyarat: bab 1–14.

Bab ini berisi soal-soal latihan dari materi lama, dipindahkan ke sini supaya semua latihan Node ada di
satu tempat. Soalnya lebih terbuka daripada latihan di setiap bab: ada daftar persyaratan, tapi tidak ada
uji otomatis. Kamu yang memutuskan kapan selesai, jadi tuliskan uji sendiri (bab 12).

## Daftar set soal

| Set | Isi | Setelah bab | Catatan |
|---|---|---|---|
| [Node.js dasar](01-latihan-nodejs/README.md) | 10 soal: modul, `package.json`, EventEmitter, stream, buffer, child process, `os`/`path` | 1, 2 | Memakai `require` (CommonJS). EventEmitter, stream, buffer, dan child process tidak dibahas di kelas ini: kerjakan dengan dokumentasi Node sebagai bacaan tambahan. Ada `solusi-jangan-dibuka-dulu.md`. |
| [Express](02-latihan-express/README.md) | 4 soal: routing, middleware kustom, body dan error, REST API `tasks` | 4, 5, 6 | Kerjakan dengan gaya kelas ini: `export const app`, status yang tepat, validasi Zod, uji dengan `node:test`. |
| [Database](03-latihan-database/README.md) | 4 soal: koneksi PostgreSQL, Sequelize ORM, MongoDB + Mongoose, CRUD MongoDB | 7, 8, 9 | Soal 1 langsung bisa. Sequelize (ORM) dan MongoDB (database NoSQL) adalah **pengayaan**: banyak lowongan menyebutnya, tapi kuasai SQL murni dulu. MongoDB perlu dipasang sendiri (`brew install mongodb-community`). |
| [Autentikasi](04-latihan-auth/README.md) | 4 soal: hash password, JWT, register/login, middleware auth | 10, 11 | Soal memakai `bcrypt`, bukan `scrypt`. Keduanya benar. Bandingkan dengan bab 10 dan tulis bedanya di jurnal. |

Setiap set punya `README.md`, `TUGAS.md` (daftar soal dan file yang dikerjakan), `CHECKLIST.md`, folder
`soal/`, dan folder `code/` (file yang kamu isi).

## Cara menjalankan

Soal-soal lama memakai `require` (CommonJS), sedangkan `kelas-node` memakai `import`. Karena itu bab ini
punya `package.json` sendiri dengan `"type": "commonjs"` dan paket tambahannya:

```bash
cd level-2-backend-nodejs/kelas-node/bab-15-proyek-latihan
npm install
node 02-latihan-express/code/01-server-dasar.js
```

Kalau ingin menulis dengan `import`, beri nama file `.mjs`.

## Cara mengerjakan

1. Kerjakan set yang sesuai setelah bab-bab di kolom "Setelah bab" selesai, bukan sekaligus di akhir.
2. Baca soal, tulis rencana di kertas, baru buka file di `code/`.
3. Untuk setiap soal Express dan database, tulis minimal 3 uji dengan `node:test` (bab 12).
4. Bandingkan hasilmu dengan pola di kunci bab yang terkait.
5. Centang `CHECKLIST.md` setiap set.

## Tantangan lanjutan

[`tantangan.md`](tantangan.md) berisi masalah backend tingkat lanjut (kontrak error, event loop yang
macet, N+1 query, *race condition*, dan lainnya), seperti yang ditemui di pekerjaan sungguhan. Kerjakan
setelah bab 14, satu tantangan per minggu, bersamaan dengan kelas berikutnya.

## Bukti selesai

- [ ] Set 02 (Express) dan 04 (Auth) selesai dengan uji sendiri.
- [ ] Set 03 soal 1 (PostgreSQL) selesai. Soal 2–4 opsional.
- [ ] Set 01: minimal soal 1–4 dan 10.
