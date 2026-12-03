# Deployment: Dari Laptop ke Internet

> Waktu baca: 25 menit. Prasyarat: aplikasi fullstack yang sudah jalan di laptop, dan
> [CORS dan cookie](../../../backend/integrasi/teori/02-cors-cookies/01-cors-dan-cookie/teori.md).

## Kenapa ini penting

Pewawancara jarang meng-clone repo dan menjalankan `npm install`. Mereka mengklik tautan. Proyek
yang bisa dibuka langsung jauh lebih meyakinkan daripada proyek yang hanya punya screenshot.

Deployment juga memperlihatkan hal-hal yang tersembunyi di laptop: alamat yang ditulis langsung di
kode, rahasia yang ikut ter-commit, dan database yang dibuat lewat klik-klik.

## Analogi: pindah dari dapur rumah ke warung

Di rumah, kamu tahu letak garam, kompor selalu menyala, dan tidak ada yang mengintip resepmu.
Di warung, semuanya harus disiapkan ulang: peralatan (server), bahan (database), resep yang
tertulis (kode di Git), dan kunci laci kas (rahasia) yang tidak boleh tertempel di dinding.

## 1. Tiga bagian, tiga tempat

```
Browser ──▶ Frontend (file statis)      Vercel, Netlify
   │
   └──────▶ Backend (proses Node)       Render, Railway
                 │
                 └──▶ Database          Neon, Supabase, Render Postgres
```

| Bagian | Yang di-deploy | Ciri |
|---|---|---|
| Frontend React (Vite) | Folder `dist/` hasil `npm run build` | Hanya file HTML, JS, CSS. Tidak ada proses yang berjalan |
| Backend Express | Kode + `npm start` | Proses yang terus berjalan dan mendengarkan port |
| Database | Layanan terpisah | Diakses backend lewat `DATABASE_URL` |

### Layanan gratis punya batas

Per November 2026 (selalu cek halaman harga terbaru, karena aturannya sering berubah):

- **Render**: web service gratis "tidur" setelah 15 menit tanpa request, dan butuh sekitar satu
  menit untuk bangun. Database Postgres gratis kedaluwarsa 30 hari setelah dibuat.
- **Railway**: akun baru mendapat kredit uji coba $5 selama 30 hari. Setelah itu ada paket gratis
  dengan kredit $1 per bulan, dan layanannya tidur saat tidak dipakai.

Artinya, request pertama pewawancara bisa lambat. Tulis di README: "Server gratis, request pertama
bisa butuh ±1 menit." Itu jauh lebih baik daripada pewawancara mengira aplikasimu rusak.

## 2. Variabel lingkungan: satu kode, banyak tempat

Kode yang sama berjalan di laptop dan di server. Yang berbeda adalah **konfigurasinya**, dan itu
disimpan di variabel lingkungan, bukan di kode.

### Backend

```js
// server.js
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server di port ${PORT}`));
```

```
# .env (di laptop, TIDAK di-commit)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/tokobuku
JWT_SECRET=isi-dengan-teks-acak-panjang
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

- `PORT`: platform yang menentukan port. Kode yang memakai `app.listen(4000)` saja bisa gagal
  dijalankan di server.
- Di platform, isi variabel yang sama lewat dashboard (menu *Environment*). Nilai production
  berbeda: `JWT_SECRET` baru yang panjang, `CORS_ORIGIN` berisi alamat Vercel, dan
  `NODE_ENV=production`.
- Buat `.env.example` berisi nama variabel tanpa nilai rahasia, dan commit file itu supaya orang
  lain tahu apa yang perlu diisi.

### Frontend: ditanam saat build

Percobaan dengan Vite 8. Dua file env:

```
# .env
VITE_API_URL=http://localhost:4000/api
JWT_SECRET=jangan-bocor-123

# .env.production
VITE_API_URL=https://api-tokobuku.onrender.com/api
```

Kode `main.js` membaca `import.meta.env.VITE_API_URL` dan `import.meta.env.JWT_SECRET`. Setelah
`vite build`, isi file `dist/assets/index-piJ1de60.js`:

- `https://api-tokobuku.onrender.com/api` **tertulis langsung** di dalamnya (dari
  `.env.production`, karena build memakai mode production).
- `jangan-bocor-123` **tidak ada**, karena variabel tanpa awalan `VITE_` tidak dimasukkan.

Dua pelajaran:

1. Semua `VITE_...` bisa dibaca siapa pun yang membuka DevTools. **Tidak boleh ada rahasia** di
   frontend.
2. Nilainya ditanam saat build. Kalau `VITE_API_URL` diubah di dashboard Vercel, aplikasi harus
   **di-build ulang** (redeploy), bukan hanya di-restart.

## 3. Masalah klasik SPA: refresh menghasilkan 404

React Router mengatur URL di browser. Di server, hanya ada satu file `index.html`. Saat pengguna
membuka `/dashboard` langsung atau menekan refresh, server mencari file bernama `dashboard` dan
tidak menemukannya.

Percobaan dengan server file statis biasa: `GET /dashboard` → **404**. Setelah ditambah aturan
"semua URL yang bukan file kirim `index.html`": `GET /dashboard` → 200 berisi `index.html`, lalu
React Router menampilkan halaman yang benar.

Di Vercel, aturan ini ditulis di `vercel.json`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

(Bentuk lengkap dan pengecualiannya dibahas di soal praktikum `04-latihan-deployment/01`.)

## 4. Database production: dibuat dengan migration

Tabel di database production jangan dibuat dengan klik-klik atau menyalin perintah satu per satu.
Simpan perintah pembuatan tabel di file (*migration*) yang ikut di Git, lalu jalankan file yang
sama di laptop dan di production. Dengan begitu struktur database selalu bisa dibuat ulang, dan
perubahan tercatat.

Hal lain yang perlu diingat:

- `DATABASE_URL` dari layanan database dipasang di environment backend, bukan di kode.
- Banyak layanan database di cloud mewajibkan koneksi SSL. Kalau koneksi ditolak, baca
  dokumentasi layanannya tentang opsi SSL untuk `pg`.
- Data production adalah data sungguhan. Jangan menjalankan perintah percobaan (`DROP`, `DELETE`
  tanpa `WHERE`) di sana.

## 5. Endpoint health check

```js
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
```

Platform bisa memakai endpoint ini untuk memeriksa apakah servermu hidup, dan kamu bisa membukanya
di browser untuk memastikan backend sudah berjalan sebelum menguji frontend.

## 6. Urutan deploy yang aman

1. Pastikan `.env` ada di `.gitignore`. Cek `git log` untuk memastikan rahasia tidak pernah
   ter-commit. Kalau pernah, **ganti rahasianya**. Menghapus file di commit berikutnya tidak
   menghapusnya dari riwayat Git.
2. Buat database, jalankan migration.
3. Deploy backend, isi environment (`DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`,
   `NODE_ENV=production`). Buka `/api/health`.
4. Deploy frontend dengan `VITE_API_URL` mengarah ke backend.
5. Perbarui `CORS_ORIGIN` di backend dengan alamat frontend yang sebenarnya.
6. Uji alur utama di jendela **incognito**: daftar, login, refresh halaman, logout.
7. Periksa tab Console dan Network. Tidak boleh ada error merah.

## Saat ada masalah, baca log

| Gejala | Kemungkinan penyebab |
|---|---|
| Error CORS di console | `CORS_ORIGIN` belum diisi alamat frontend, atau beda `http`/`https` |
| Frontend memanggil `localhost:4000` | `VITE_API_URL` belum diisi, atau belum di-build ulang |
| Deploy backend gagal, atau alamatnya tidak menjawab | Tidak memakai `process.env.PORT`, atau crash saat start (lihat log) |
| `relation "users" does not exist` | Migration belum dijalankan di database production |
| Login berhasil tapi langsung dianggap logout | Masalah cookie lintas situs (lihat topik CORS dan cookie) |
| Refresh halaman 404 | Belum ada rewrite ke `index.html` |

Platform menyediakan menu **Logs**. Biasakan membacanya sebelum mengubah kode.

## Kesalahan umum

- Commit `.env` ke GitHub.
- Menaruh rahasia di variabel `VITE_`.
- `app.listen(4000)` tanpa `process.env.PORT`.
- Membuat tabel production secara manual tanpa migration.
- Lupa mengubah `CORS_ORIGIN` setelah frontend punya alamat production.
- Menguji hanya di browser yang sudah punya cookie lama, bukan di jendela incognito.

## Ringkasan

- Frontend (file statis), backend (proses Node), dan database biasanya di tiga tempat berbeda.
- Konfigurasi dan rahasia ada di variabel lingkungan, bukan di kode.
- Nilai `VITE_` ditanam saat build dan bisa dibaca siapa pun.
- SPA butuh rewrite ke `index.html` supaya refresh tidak 404.
- Struktur database dibuat dengan migration.
- Layanan gratis punya batas. Tulis di README kalau request pertama bisa lambat.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [04-latihan-deployment](../../../../labs/infrastructure/deployment/TUGAS.md) soal 01–04.
- Topik berikutnya: [berpikir seperti penyerang](../../../cybersecurity/web/01-berpikir-seperti-penyerang/teori.md).
