# API Perpustakaan

Proyek bab 14 Kelas Node.js. Spesifikasi lengkap ada di [materi bab 14](../../materi.md).

## Menjalankan

Dari folder `lessons/06-backend/nodejs`:

```bash
npm run seed
node --env-file=.env --watch bab-14-proyek-perpustakaan/latihan/perpustakaan-api/src/server.mjs
```

## Menguji

```bash
npm run uji -- bab-14-proyek-perpustakaan/latihan/perpustakaan-api/uji/                     # semua
npm run uji -- bab-14-proyek-perpustakaan/latihan/perpustakaan-api/uji/1-buku.test.mjs      # satu tahap
```

Folder `uji/` tidak diubah. Semua kodemu ada di `src/`.
