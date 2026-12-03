# Soal Teori: Frontend Memanggil API

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Kenapa body kosong?

```js
await fetch("http://localhost:4000/api/v1/ulasan", {
  method: "POST",
  body: JSON.stringify({ bukuId: 3, bintang: 5 }),
});
```

Backend memakai `app.use(express.json())`, tetapi validasinya selalu menjawab "bukuId wajib diisi".
Kenapa? Perbaiki kodenya.

## Soal 2: Tebak hasilnya

Server menjawab `404` dengan body `{ "error": { "kode": "ULASAN_TIDAK_ADA", "pesan": "Ulasan tidak ditemukan" } }`.

```js
// A
try {
  const res = await fetch("/api/v1/ulasan/77");
  console.log("A berhasil", res.status);
} catch (e) {
  console.log("A gagal", e.message);
}

// B
try {
  const res = await axios.get("/api/v1/ulasan/77");
  console.log("B berhasil", res.status);
} catch (e) {
  console.log("B gagal", e.response.data.error.pesan);
}
```

Apa yang tercetak di A dan di B?

## Soal 3: Server mati

Dengan fungsi `request()` di teori, apa yang terjadi kalau backend belum dijalankan? Apa nilai
`err.status`, `err.kode`, dan `err.message`?

## Soal 4: Kenapa satu pintu?

Tim kamu punya 30 komponen yang masing-masing memanggil
`fetch("http://localhost:4000/api/v1/...")`. Sebutkan dua masalah yang akan muncul saat aplikasi
di-deploy, dan bagaimana modul klien API mencegahnya.

## Soal 5: Pesan untuk pengguna

```js
try {
  await api.post("/daftar", data);
} catch (err) {
  setPesan(err.message);
}
```

Saat email sudah terdaftar, server menjawab 409 dengan pesan "Email sudah terdaftar". Apa yang
tampil di layar? Perbaiki supaya pengguna melihat pesan yang jelas, termasuk saat server tidak bisa
dihubungi.

## Soal 6: Benar atau salah

a. `fetch` melempar error kalau status response 500.
b. Axios otomatis mengubah objek body menjadi JSON.
c. `VITE_API_URL` boleh berisi kunci rahasia karena file `.env` tidak masuk Git.
d. Interceptor response axios bisa dipakai untuk menangani semua 401 di satu tempat.
e. Tanpa `credentials: "include"`, cookie tidak dikirim ke backend yang beda origin.
