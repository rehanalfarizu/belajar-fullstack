# Soal Teori: Aplikasi di Production

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Ukur dulu

Halaman katalog "Bioskopku" terasa lambat. Temanmu langsung ingin menambah Redis. Apa yang
sebaiknya dilakukan lebih dulu, dan alat apa yang dipakai?

## Soal 2: Baca log

```
{"method":"GET","url":"/api/film","status":200,"ms":45}
{"method":"GET","url":"/api/film/12/jadwal","status":200,"ms":2380}
{"method":"POST","url":"/api/pesanan","status":500,"ms":12}
{"method":"GET","url":"/api/film/12/jadwal","status":200,"ms":2410}
```

a. Endpoint mana yang perlu diselidiki untuk performa? Apa dugaan penyebabnya?
b. Baris mana yang menunjukkan masalah lain, dan apa yang kamu lakukan selanjutnya?

## Soal 3: Isi log

Temanmu menambahkan `console.log(req.body)` di endpoint login supaya mudah melacak masalah. Apa
risikonya?

## Soal 4: Cache file frontend

Kenapa `index-a1b2c3.js` boleh di-cache satu tahun, tapi `index.html` tidak boleh? Apa yang terjadi
kalau `index.html` juga di-cache satu tahun?

## Soal 5: Cache data

Backend menyimpan daftar kategori film di memori selama 10 menit. Admin menambah kategori "Horor".

a. Kapan kategori baru itu muncul di aplikasi?
b. Sebutkan satu cara supaya kategori baru langsung muncul.

## Soal 6: Kompresi atau paginasi?

Endpoint `GET /api/film` mengembalikan 5.000 film (sekitar 2 MB). Temanmu berkata: "Pasang
compression saja, ukurannya jadi sepersepuluh." Apakah itu cukup? Jelaskan.

## Soal 7: Email konfirmasi

Endpoint `POST /api/pesanan` menyimpan pesanan lalu mengirim email konfirmasi. Rata-rata butuh
4 detik, dan kadang gagal karena layanan email lambat. Apa saranmu?
