# Soal Teori: Pinia dan HTTP

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Perlu store atau tidak?

a. Teks yang sedang diketik di kolom pencarian satu halaman.
b. Data pengguna yang sedang login (dipakai navbar, guard router, dan halaman profil).
c. Status buka-tutup dropdown di satu komponen.
d. Daftar buku yang ingin dipinjam (dipakai di kartu buku, ikon di navbar, dan halaman konfirmasi).

## Soal 2: Tulis store

Tulis store `useNotifikasiStore` (gaya setup) dengan: state `daftar` (array `{ id, pesan, dibaca }`),
getter `belumDibaca` (jumlah yang `dibaca === false`), action `tambah(pesan)`, dan action
`tandaiSemuaDibaca()`.

## Soal 3: Angka tidak berubah

```js
const notif = useNotifikasiStore();
const { belumDibaca } = notif;
```

Navbar menampilkan `{{ belumDibaca }}`. Setelah notifikasi baru masuk, angkanya tidak berubah.
Kenapa? Perbaiki.

## Soal 4: Mengubah langsung

Tiga komponen menulis `store.daftar.push(buku)` sendiri-sendiri untuk menambah buku ke daftar
pinjaman. Aturan "maksimal 3 buku dan tidak boleh ganda" hanya ditulis di salah satu komponen. Apa
masalahnya? Bagaimana seharusnya?

## Soal 5: Harga dari store

Saat checkout denda, frontend mengirim `{ pinjamanId: 5, totalDenda: store.totalDenda }` ke backend,
dan backend menyimpan `totalDenda` apa adanya. Jelaskan serangannya dan perbaikannya.

## Soal 6: Action async

Tulis action `muatRiwayat()` di sebuah store yang mengambil `GET /api/riwayat`, menyimpan hasilnya,
dan menyimpan status `memuat`/`sukses`/`gagal`. Kenapa header `Accept: application/json` penting
kalau backend-nya Laravel?
