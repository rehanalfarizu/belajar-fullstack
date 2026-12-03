# Kunci Jawaban: Kontrak API

Contoh paginasi, pembatasan `batas`, dan bentuk error di teori sudah dijalankan dengan Express.

---

## Soal 1

a. `GET /api/film/7`
b. `DELETE /api/jadwal/30`
c. `POST /api/tiket` dengan body `{ "jadwalId": 30, "kursi": "A5" }`. `GET` tidak boleh membuat data.
d. Terlalu dalam. Misalnya `GET /api/jadwal/30/kursi/A5` untuk status kursi, atau
   `GET /api/tiket?jadwal=30&kursi=A5` untuk pemesannya.
e. `PATCH /api/tiket/88` dengan body `{ "harga": 45000 }`.

## Soal 2

a. 201 · b. 409 · c. 404 · d. 401 · e. 403 · f. 400 · g. 204 · h. 500 (atau 503 kalau server
sengaja memberi tahu layanannya sedang tidak tersedia).

## Soal 3

a. **401**. Frontend mencoba memperbarui token (kalau memakai refresh token). Kalau gagal,
   arahkan ke halaman login.
b. **403**. Kasir sudah login, hanya tidak punya izin. Tampilkan pesan "tidak punya akses".
   Mengarahkan ke login tidak ada gunanya.

## Soal 4

Masalah:

1. Status 200 untuk kegagalan. Frontend dan alat monitoring menganggapnya berhasil.
2. Pesan error database bocor (nama tabel dan constraint). Ini memberi petunjuk ke penyerang dan
   membingungkan pengguna.
3. Tidak ada kode tetap yang bisa diperiksa frontend, dan bentuknya (`sukses`, `message`)
   kemungkinan berbeda dengan endpoint lain.

Lebih baik:

```
HTTP/1.1 409 Conflict
{ "error": { "kode": "EMAIL_SUDAH_ADA", "pesan": "Email sudah terdaftar" } }
```

## Soal 5

a. Film nomor 6–10 (`mulai = (2 - 1) × 5 = 5`, jadi indeks 5 sampai 9).
b. `{ "halaman": 2, "batas": 5, "total": 12, "totalHalaman": 3 }`
c. Tanpa batas atas, satu request seperti `?batas=1000000` memaksa server membaca dan mengirim
   seluruh data. Server dan database bisa kewalahan, baik karena kebetulan maupun disengaja.

## Soal 6

Pesan bisa diubah kapan saja (diperbaiki ejaannya, diterjemahkan, dibuat lebih ramah), sehingga
`if (pesan === "Kursi sudah dipesan")` bisa tiba-tiba tidak cocok lagi. `kode` adalah bagian kontrak
yang tidak berubah, jadi aman dipakai untuk logika. `pesan` cukup ditampilkan.

## Soal 7

Perubahan ini merusak aplikasi lama, karena aplikasi itu mengharapkan angka. Buat versi baru
(`/api/v2/...`) dengan bentuk baru, dan biarkan `/api/v1` tetap mengembalikan angka sampai
sebagian besar pengguna sudah memperbarui aplikasinya. Umumkan kapan `v1` akan dimatikan.

Alternatif yang tidak merusak: tambahkan field baru (misalnya `hargaDetail`) di samping `harga`
yang lama. Menambah field biasanya aman, sedangkan mengubah atau menghapus field tidak.
