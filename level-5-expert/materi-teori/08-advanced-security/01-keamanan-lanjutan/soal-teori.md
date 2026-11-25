# Soal Teori: Keamanan Lanjutan

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: STRIDE

Fitur baru: "Petugas bisa mengekspor data seluruh anggota (nama, NIM, email, nomor HP) ke CSV."
Untuk setiap huruf STRIDE, tulis satu ancaman yang mungkin dan satu kontrolnya.

## Soal 2: JWT

```js
const token = jwt.sign({ sub: user.id, role: user.role }, "perpus123");
// ...
const data = jwt.verify(token, "perpus123");
```

Sebutkan dua masalah keamanan dan perbaikannya.

## Soal 3: Token reset

Token reset password dibuat dengan `Date.now().toString()` dan disimpan apa adanya di kolom
`reset_token`, tanpa batas waktu. Sebutkan tiga masalah dan perbaikan masing-masing.

## Soal 4: SSRF

Fitur "tambahkan sampul buku dari URL" mengambil gambar dengan `fetch(urlDariPengguna)` di server.

a. Tulis tiga URL yang bisa dipakai penyerang dan apa tujuannya.
b. Kenapa memeriksa alamat IP sekali sebelum `fetch` belum cukup?
c. Sebutkan perlindungan yang lebih kuat.

## Soal 5: Upload

Foto profil disimpan sebagai `public/uploads/` + `req.file.originalname`. Sebutkan tiga masalahnya.

## Soal 6: Paket baru

Temanmu ingin memasang paket `expres-validator` (perhatikan ejaannya) karena ada di hasil pencarian
pertama. Apa yang harus diperiksa sebelum memasang paket baru?

## Soal 7: Rahasia bocor di log

Log production berisi baris `Login request: {"email":"...","password":"..."}` selama tiga bulan. Apa
langkah yang perlu diambil?
