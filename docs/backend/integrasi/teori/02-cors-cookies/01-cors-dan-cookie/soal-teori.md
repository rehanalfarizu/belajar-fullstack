# Soal Teori: CORS dan Cookie

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Satu origin atau bukan?

Halaman dibuka di `http://localhost:5173`. Mana yang satu origin dengannya?

a. `http://localhost:5173/api/film`
b. `http://localhost:4000/api/film`
c. `https://localhost:5173/api/film`
d. `http://127.0.0.1:5173/api/film`

## Soal 2: "Tapi di Postman jalan!"

Temanmu berkata: "API-ku jalan di Postman, tapi gagal di React dengan error CORS. Berarti
backend-ku rusak." Jelaskan kenapa pernyataannya keliru, dan apa yang harus ia ubah.

## Soal 3: Log server

Frontend (port 5173) menjalankan kode di bawah ke backend (port 4000) yang belum memasang CORS:

```js
// A
await fetch("http://localhost:4000/api/film");
// B
await fetch("http://localhost:4000/api/film", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ judul: "Laskar Pelangi" }),
});
```

Untuk A dan B, request apa yang tercatat di log server? Apakah film baru tersimpan di B?

## Soal 4: Bintang dan cookie

```js
app.use(cors({ origin: "*", credentials: true }));
```

Frontend memanggil `fetch(url, { credentials: "include" })`. Apa yang terjadi, dan bagaimana
memperbaikinya?

## Soal 5: Login berhasil, tapi tetap 401

```js
await fetch("http://localhost:4000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});
const res = await fetch("http://localhost:4000/api/auth/me", { credentials: "include" });
// res.status === 401
```

Backend sudah memakai `cors({ origin: "http://localhost:5173", credentials: true })`. Kenapa
masih 401?

## Soal 6: Atribut cookie

Jelaskan fungsi setiap atribut dan serangan apa yang dicegahnya:

a. `HttpOnly`
b. `Secure`
c. `SameSite=Lax`

## Soal 7: Deploy dua situs

Frontend di `bioskopku.vercel.app`, backend di `bioskopku-api.onrender.com`, login memakai cookie
`SameSite=Lax`. Di laptop semuanya jalan, tapi di production pengguna selalu dianggap belum login.

a. Kenapa di laptop jalan?
b. Kenapa di production gagal?
c. Sebutkan dua cara memperbaikinya.
