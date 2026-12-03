# Kunci Jawaban: Alur Login Fullstack

Endpoint Pola A sudah diuji dengan Express, bcrypt, dan jsonwebtoken. Interceptor Pola B sudah
diuji di Chromium dengan axios dan server yang memakai rotasi refresh token.

---

## Soal 1

S → U → Q → T → P → R

## Soal 2

Frontend tidak memeriksa sesi saat aplikasi dibuka. State React (AuthContext) kosong setiap
halaman dimuat ulang, dan JavaScript tidak bisa membaca cookie `httpOnly`. Perbaikannya: di
`AuthProvider`, panggil `GET /api/auth/me` (dengan `credentials: "include"`) di `useEffect` saat
pertama kali dipasang, lalu isi `user` dari jawabannya.

## Soal 3

Selama `/auth/me` belum menjawab, `user` masih `null`, dan rute terlindungi langsung
mengarahkan ke `/login`. Perbaikan: tambahkan state `memeriksa` (awalnya `true`, menjadi `false`
setelah `/me` selesai). Rute terlindungi menampilkan "Memeriksa sesi..." selama `memeriksa`, dan
baru memutuskan setelah itu.

## Soal 4

Kalau pesannya berbeda ("Email tidak terdaftar" dan "Password salah"), penyerang bisa mencoba
banyak email dan mengetahui email mana yang terdaftar. Daftar itu bisa dipakai untuk menebak
password atau mengirim phishing yang lebih meyakinkan. Pesan yang sama tidak memberi petunjuk.

## Soal 5

a. Kalau access token bocor, token itu hanya bisa dipakai sebentar. Access token tidak dicek ke
   database di setiap request, jadi tidak bisa dicabut sebelum kedaluwarsa.
b. Cookie `httpOnly` tidak bisa dibaca JavaScript, sehingga tidak bisa dicuri lewat XSS.
   `path=/api/auth` membuat cookie hanya dikirim ke endpoint auth, bukan ke semua request.
c. Access token di memori hilang. Aplikasi langsung memanggil `POST /api/auth/refresh` (cookie
   refresh ikut otomatis) untuk mendapat access token baru. Kalau gagal, pengguna dianggap belum
   login.

## Soal 6

Contoh masalah:

1. **Perulangan tanpa akhir**: kalau `/auth/refresh` sendiri menjawab 401, interceptor mencoba
   refresh lagi, dan seterusnya. Request asli yang terus 401 juga diulang tanpa batas.
2. **Logout tiba-tiba saat beberapa request gagal bersamaan**: setiap request memanggil refresh
   dengan refresh token yang sama. Yang pertama berhasil dan memicu rotasi, sisanya memakai token
   yang sudah dicabut dan mendapat 401. Dalam percobaan, dari tiga request bersamaan hanya satu
   yang berhasil.

Perbaikan: tandai request yang sudah diulang (`_sudahDiulang`), jangan refresh untuk request ke
`/auth/refresh`, dan bagikan satu promise refresh untuk semua request yang menunggu.

## Soal 7

**Salah.** Menyembunyikan tombol hanya mengubah tampilan. Siapa pun yang punya token sah bisa
memanggil `DELETE /api/film/7` langsung dengan curl atau console browser.

```js
const izinkan = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ error: { kode: "TIDAK_BERHAK", pesan: "Tidak punya akses" } });

app.delete("/api/film/:id", wajibLogin, izinkan("admin"), hapusFilm);
```

## Soal 8

Payload JWT hanya di-encode base64url, **tidak dienkripsi**. Siapa pun yang memegang token bisa
membaca isinya. Hash password tidak boleh keluar dari server. Hash yang bocor bisa dicoba ditebak
secara offline. Simpan di payload hanya yang perlu dan tidak rahasia, misalnya `sub` (id) dan
`role`.
