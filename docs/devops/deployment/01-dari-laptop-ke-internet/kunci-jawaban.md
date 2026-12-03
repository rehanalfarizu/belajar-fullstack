# Kunci Jawaban: Deployment

Perilaku variabel `VITE_` saat build dan rewrite SPA sudah dicek dengan Vite 8 dan Express. Batas
layanan gratis dicek dari dokumentasi Render dan Railway pada November 2026.

---

## Soal 1

| Bagian | Yang di-deploy | Contoh layanan |
|---|---|---|
| React (Vite) | Folder `dist/` hasil `npm run build` (file statis) | Vercel, Netlify |
| Express | Kode backend, dijalankan dengan `npm start` | Render, Railway |
| PostgreSQL | Database terkelola, diakses lewat `DATABASE_URL` | Neon, Supabase, Render Postgres |

## Soal 2

Platform menentukan port lewat variabel `PORT` dan meneruskan request ke port itu. Server yang
mendengarkan 5000 tidak menerima request tersebut, sehingga platform menganggap deploy gagal.

```js
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`jalan di ${PORT}`));
```

## Soal 3

a. Semua variabel `VITE_` ditanam ke file JavaScript hasil build dan bisa dibaca siapa pun lewat
   DevTools. Dengan `JWT_SECRET`, siapa pun bisa membuat token palsu, misalnya token admin.
   Rahasia hanya boleh ada di backend. Ganti kunci itu karena sudah dianggap bocor.
b. Nilai `VITE_` dimasukkan ke kode **saat build**. Mengubah dashboard tidak mengubah file yang
   sudah dibuat. Jalankan ulang deploy (build ulang) setelah mengubah variabel.

## Soal 4

Di server hanya ada `index.html` dan file di `assets/`. Tidak ada file bernama `jadwal`, sehingga
server menjawab 404. Lewat menu tidak masalah karena React Router mengganti URL di browser tanpa
meminta halaman baru ke server.

Perbaikan: tambahkan rewrite yang mengirim `index.html` untuk semua URL yang bukan file. Di Vercel:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

## Soal 5

**Belum selesai.** Commit lama masih menyimpan isi file itu di riwayat Git, dan repo publik bisa
sudah disalin atau dipindai bot. Yang harus dilakukan:

1. **Ganti semua rahasia**: buat `JWT_SECRET` baru dan ubah password database.
2. Perbarui nilai itu di environment platform.
3. Pastikan `.env` ada di `.gitignore`.
4. (Opsional) Bersihkan riwayat Git dengan alat khusus. Ini tidak menggantikan langkah 1.

## Soal 6

a. `CORS_ORIGIN` di backend belum berisi alamat frontend production (atau beda `http`/`https`,
   atau ada `/` berlebih di akhir).
b. Migration belum dijalankan di database production, sehingga tabel `film` belum ada.
c. Server gratis tidur setelah tidak ada request (di Render, setelah 15 menit) dan butuh sekitar
   satu menit untuk bangun. Tulis di README.

## Soal 7

Frontend bergantung pada alamat backend (`VITE_API_URL`). Kalau backend belum jalan, kamu tidak
bisa membedakan apakah error di frontend berasal dari kode frontend, alamat yang salah, atau
backend yang mati. Dengan memastikan `/api/health` menjawab lebih dulu, satu kemungkinan
penyebab sudah tersingkir.
