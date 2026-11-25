# Soal Teori: Kontrak API

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Perbaiki URL

Tulis ulang endpoint berikut supaya mengikuti aturan REST (method + URL):

a. `GET /api/getFilmById?id=7`
b. `POST /api/hapusJadwal/30`
c. `GET /api/tambahTiket?jadwal=30&kursi=A5`
d. `GET /api/film/7/jadwal/30/kursi/A5/pemesan`
e. `POST /api/updateHargaTiket/88` (hanya mengubah harga)

## Soal 2: Status code

Status apa yang paling tepat?

a. Tiket berhasil dipesan.
b. Kursi A5 sudah dipesan orang lain.
c. Jadwal id 999 tidak ada.
d. Request tanpa token ke `GET /api/tiket-saya`.
e. Pengguna biasa memanggil `DELETE /api/film/7`.
f. Body tidak berisi `kursi`.
g. Pesanan berhasil dibatalkan dan tidak ada isi yang dikembalikan.
h. Database tidak bisa dihubungi.

## Soal 3: 401 atau 403?

Untuk setiap situasi, sebutkan kodenya dan apa yang sebaiknya dilakukan frontend.

a. Token sudah kedaluwarsa.
b. Kasir membuka laporan keuangan yang hanya untuk manajer.

## Soal 4: Response yang bermasalah

Sebuah backend mengembalikan ini saat email sudah terdaftar:

```
HTTP/1.1 200 OK
{ "sukses": false, "message": "duplicate key value violates unique constraint \"users_email_key\"" }
```

Sebutkan tiga masalahnya dan tulis response yang lebih baik.

## Soal 5: Paginasi

Endpoint `GET /api/film?halaman=2&batas=5` dari 12 film.

a. Film nomor berapa saja yang dikembalikan?
b. Tulis isi `meta`-nya.
c. Kenapa backend harus membatasi nilai `batas` maksimal?

## Soal 6: Kenapa ada `kode`?

Response error punya `kode` (misalnya `KURSI_SUDAH_DIPESAN`) dan `pesan`. Kenapa frontend
sebaiknya memeriksa `kode`, bukan `pesan`?

## Soal 7: Versi

Kamu ingin mengubah `harga` di response dari angka (`50000`) menjadi objek
(`{ "nilai": 50000, "mataUang": "IDR" }`). Aplikasi Android versi lama masih dipakai banyak orang.
Apa yang sebaiknya kamu lakukan?
