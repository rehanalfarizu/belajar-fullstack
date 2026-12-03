# Proyek akhir — Toko daring sederhana

## Gambaran umum

Bangun toko daring dengan React dan Vite untuk antarmuka, Express untuk API, dan
SQLite untuk basis data. Gunakan JWT (JSON Web Token) sebagai token autentikasi.
Proyek ini dinilai berdasarkan [kriteria penyelesaian Level 5](../../../docs/software-engineering/lanjutan/README.md).

## Fitur utama

| Fitur | Deskripsi |
|---|---|
| Autentikasi dan otorisasi | Daftar, masuk, JWT, dan kontrol akses berbasis peran (RBAC) untuk admin dan pengguna |
| Produk | Semua orang dapat melihat produk. Admin dapat menambah, melihat, mengubah, dan menghapusnya (CRUD). |
| Keranjang | Tambah barang, ubah jumlah, dan hapus barang |
| Pesanan | Buat pesanan dan lihat riwayat |
| Halaman publik | Beranda, daftar produk, dan detail produk |

## Struktur folder

```text
final-project/
├── client/               → Vite + React
│   ├── src/
│   │   ├── components/   → Komponen antarmuka yang dapat dipakai ulang
│   │   ├── pages/        → Halaman untuk setiap rute
│   │   ├── context/      → Context React untuk autentikasi dan keranjang
│   │   ├── hooks/        → Hook buatan sendiri untuk berbagi logika komponen
│   │   └── services/     → Pemanggilan API
│   └── vite.config.js
├── server/               → Express API
│   ├── src/
│   │   ├── routes/       → /auth, /products, /orders, /cart
│   │   ├── middleware/  → Pemeriksaan autentikasi, peran admin, dan masukan
│   │   ├── controllers/ → Logika bisnis
│   │   └── db/          → Konfigurasi SQLite dan data awal
│   └── package.json
└── README.md
```

## Endpoint API

Setiap endpoint memasangkan metode HTTP dan URL untuk satu operasi.

### Autentikasi

```text
POST /api/auth/register   — Daftarkan akun baru
POST /api/auth/login      — Masuk dan terima JWT
GET  /api/auth/me         — Lihat data akun yang sedang masuk (perlu autentikasi)
```

### Produk

```text
GET    /api/products           — Lihat daftar produk (publik)
GET    /api/products/:id       — Lihat detail produk (publik)
POST   /api/products           — Tambah produk (khusus admin)
PUT    /api/products/:id       — Ubah produk (khusus admin)
DELETE /api/products/:id       — Hapus produk (khusus admin)
```

### Keranjang

```text
GET    /api/cart               — Lihat isi keranjang sendiri (perlu autentikasi)
POST   /api/cart               — Tambah barang ke keranjang
PUT    /api/cart/:itemId       — Ubah jumlah barang
DELETE /api/cart/:itemId       — Hapus barang dari keranjang
```

### Pesanan

```text
GET    /api/orders             — Lihat riwayat pesanan sendiri (perlu autentikasi)
POST   /api/orders             — Buat pesanan dari isi keranjang
```

## Kebutuhan pengguna

### Pengunjung yang belum masuk

- [ ] Lihat daftar produk
- [ ] Lihat detail produk
- [ ] Daftar akun baru
- [ ] Masuk ke akun

### Pengguna yang sudah masuk

- [ ] Tambah produk ke keranjang
- [ ] Ubah jumlah barang di keranjang
- [ ] Hapus barang dari keranjang
- [ ] Konfirmasi isi keranjang untuk membuat pesanan
- [ ] Lihat riwayat pesanan

### Admin

- [ ] Tambah produk baru
- [ ] Ubah produk
- [ ] Hapus produk
- [ ] Lihat semua pesanan

## Fitur tambahan

- [ ] Pencarian produk
- [ ] Penyaringan berdasarkan kategori
- [ ] Pembagian daftar produk ke beberapa halaman
- [ ] Unggah gambar
- [ ] Notifikasi surel yang disimulasikan dengan `console.log`
- [ ] Pembagian riwayat pesanan ke beberapa halaman

## Cara mengerjakan

1. Buat folder `final-project/`.
2. Siapkan server dengan Express dan SQLite.
3. Siapkan antarmuka dengan React dan Vite.
4. Uji semua endpoint dengan `curl`.
5. Hubungkan React ke API.
6. Tambahkan fitur satu per satu.
7. Uji alur pengguna dari antarmuka hingga penyimpanan data.

## Evaluasi

1. Pengguna bisa mendaftar dan masuk.
2. Pengguna bisa menambah, melihat, mengubah jumlah, dan menghapus barang di keranjang.
3. Pengguna bisa membuat pesanan dari isi keranjang.
4. Admin bisa menambah, melihat, mengubah, dan menghapus produk.
5. Semua data tersimpan di SQLite.
