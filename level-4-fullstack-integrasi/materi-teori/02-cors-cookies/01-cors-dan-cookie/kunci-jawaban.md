# Kunci Jawaban: CORS dan Cookie

Semua perilaku di bawah sudah dicek di Chromium dengan backend Express dan paket `cors`.

---

## Soal 1

Hanya **a**. b beda port, c beda skema (`https`), d beda host (`127.0.0.1` bukan `localhost`).

## Soal 2

Backend-nya tidak rusak. CORS adalah aturan **browser**: browser menahan jawaban dari origin lain
kecuali server memberi izin lewat header `Access-Control-Allow-Origin`. Postman bukan browser,
jadi tidak menerapkan aturan itu.

Yang harus diubah: pasang `cors({ origin: "http://localhost:5173" })` (ditambah
`credentials: true` kalau memakai cookie) di backend, sebelum route. Atau pakai proxy Vite saat
pengembangan.

## Soal 3

- **A**: log mencatat `GET /api/film`. Request sampai dan dijalankan. Browser hanya menahan
  jawabannya, jadi di frontend muncul `TypeError: Failed to fetch`.
- **B**: log hanya mencatat `OPTIONS /api/film` (preflight). Karena preflight tidak mendapat izin,
  `POST`-nya tidak pernah dikirim, sehingga film **tidak** tersimpan.

## Soal 4

Browser menolak jawabannya dengan pesan bahwa `Access-Control-Allow-Origin` tidak boleh `*` saat
credentials mode `include`. Perbaikan: sebutkan origin dengan jelas.

```js
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
```

## Soal 5

Request **login** tidak memakai `credentials: "include"`. Tanpa opsi itu, browser mengabaikan
`Set-Cookie` dari jawaban lintas origin, sehingga cookie tidak pernah tersimpan. Tambahkan
`credentials: "include"` di request login juga (atau di modul klien API, supaya berlaku untuk
semua request).

## Soal 6

a. `HttpOnly`: cookie tidak bisa dibaca `document.cookie`. Mencegah pencurian token lewat **XSS**.
b. `Secure`: cookie hanya dikirim lewat HTTPS. Mencegah cookie **diintip di jaringan** (misalnya
   Wi-Fi publik).
c. `SameSite=Lax`: cookie tidak dikirim pada `POST`, `fetch`, atau gambar dari situs lain, tetapi
   tetap dikirim saat pengguna mengklik tautan ke situsmu. Mengurangi risiko **CSRF**.

## Soal 7

a. `localhost:5173` dan `localhost:4000` beda origin tapi **satu situs** (port tidak dihitung),
   jadi cookie `Lax` tetap bekerja.
b. `vercel.app` dan `onrender.com` adalah **dua situs berbeda**. Cookie `Lax` yang dipasang lewat
   `fetch` lintas situs tidak disimpan dan tidak dikirim.
c. Contoh:
   1. Buat frontend meneruskan `/api/*` ke backend (rewrite/proxy di Vercel), sehingga browser
      hanya berbicara dengan satu situs.
   2. Pakai domain sendiri untuk keduanya (`app.bioskopku.com` dan `api.bioskopku.com`).
   3. (Paling tidak disarankan) `SameSite=None; Secure`, dengan risiko diblokir oleh browser yang
      membatasi cookie pihak ketiga, dan wajib disertai perlindungan CSRF.
