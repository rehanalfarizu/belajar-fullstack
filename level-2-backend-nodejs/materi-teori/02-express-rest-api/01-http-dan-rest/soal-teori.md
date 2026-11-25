# Soal Teori: HTTP dan REST

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Bagian permintaan

```text
GET /api/produk/12?mata_uang=idr HTTP/1.1
Authorization: Bearer abc123
```

Sebutkan method, path parameter, query string, dan header-nya. Di Express, bagaimana cara
membaca angka 12, dan apa tipe datanya?

## Soal 2: Pilih method

a. Menampilkan daftar pesanan
b. Mendaftarkan akun baru
c. Menandai satu pesanan sebagai "dikirim" (hanya mengubah status)
d. Menghapus alamat pengiriman
e. Mengganti seluruh data profil dengan data baru dari form

## Soal 3: Pilih status code

a. Produk berhasil dibuat
b. Pengguna mencari produk id 999 yang tidak ada
c. Form pendaftaran dikirim tanpa email
d. Pengguna belum login mencoba melihat riwayat pesanan
e. Pengguna biasa mencoba menghapus produk (hanya admin yang boleh)
f. Mendaftar dengan email yang sudah dipakai
g. Database tidak bisa dihubungi
h. Catatan berhasil dihapus dan tidak ada isi yang dikirim balik

## Soal 4: Perbaiki desain URL

Ubah ke gaya REST (method + URL):

a. `GET /getAllUsers`
b. `POST /deleteProduct?id=5`
c. `GET /api/orders/create`
d. `POST /api/updateUserEmail/8`
e. `GET /api/searchProducts?keyword=kopi`

## Soal 5: GET yang berbahaya

Sebuah aplikasi punya tautan `<a href="/api/pesanan/7/batalkan">Batalkan</a>` yang ditangani
dengan `GET` dan langsung membatalkan pesanan. Jelaskan kenapa ini berbahaya, lalu usulkan
desain yang benar.

## Soal 6: Selalu 200

Seorang teman membuat API yang selalu membalas status `200`, dengan isi
`{ "sukses": false, "pesan": "..." }` saat gagal. Apa kerugiannya bagi developer frontend?

## Soal 7: 401 atau 403?

Jelaskan perbedaannya dengan analogi gedung kantor dan kartu akses.

## Soal 8: JSON

Mana yang JSON valid?

```text
a. { "nama": "Kopi", "harga": 15000 }
b. { nama: "Kopi", harga: 15000 }
c. { 'nama': 'Kopi' }
d. [ { "id": 1 }, { "id": 2 } ]
e. { "aktif": true, "catatan": null }
```

## Soal 9: Stateless

Apa arti HTTP bersifat *stateless*, dan apa akibatnya untuk fitur login?
