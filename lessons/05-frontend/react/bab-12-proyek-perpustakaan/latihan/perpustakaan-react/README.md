# Perpustakaan (React)

Proyek bab 12 Kelas React. Spesifikasi ada di [materi bab 12](../../materi.md).

## Menjalankan

Terminal 1, API dari Kelas Node (folder `lessons/06-backend/nodejs`):

```bash
npm run seed
node --env-file=.env bab-14-proyek-perpustakaan/latihan/perpustakaan-api/src/server.mjs
```

Terminal 2, dari folder `lessons/05-frontend/react`:

```bash
npm run proyek
```

## Menguji

```bash
npm run uji -- bab-12-proyek-perpustakaan/latihan/perpustakaan-react/uji/1-api      # satu tahap
npm run uji -- bab-12-proyek-perpustakaan/latihan/perpustakaan-react                # semua
```

Uji tidak butuh API menyala: semua fungsi `src/api.js` diganti tiruan. Folder `uji/` tidak diubah.
