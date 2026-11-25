# Kunci Jawaban: Async dan Await

Semua output sudah dicek dengan Node.js 22. Perilaku `fetch` untuk status 404 dicek dengan
server lokal.

---

## Soal 1

Contoh dengan food court:

- **Pending**: kamu sudah memesan dan memegang alat getar, makanan belum siap.
- **Fulfilled**: alat bergetar dan makananmu siap. Promise selesai dengan sebuah nilai
  (makanannya).
- **Rejected**: alat bergetar, tapi kasir bilang bahannya habis. Promise selesai dengan
  error (alasannya).

Sekali selesai (fulfilled atau rejected), keadaannya tidak berubah lagi.

## Soal 2

Output: `Promise { 'Rina' }`. Fungsi `async` selalu mengembalikan Promise, walaupun isinya
langsung tersedia.

```javascript
const nama = await ambilNama();         // di dalam fungsi async atau file .mjs
// atau
ambilNama().then((nama) => console.log(nama));
```

## Soal 3

```text
A
C
B
```

## Soal 4

```text
mulai
di luar
dapat 5
hasil 10
```

`proses()` berjalan sampai `await` pertama ("mulai"), lalu "menyerahkan giliran". Kode di luar
berjalan ("di luar"). Setelah 100 ms, `proses` dilanjutkan ("dapat 5"), selesai, lalu `.then`
dijalankan ("hasil 10").

## Soal 5

a. **Tidak.** Server menjawab, jadi `fetch` dianggap berhasil. `response.json()` juga berhasil
   karena isinya JSON yang valid.
b. `{ pesan: "tidak ditemukan" }`. Kode yang memanggil mengira ini data produk, lalu mencoba
   `data.nama` dan mendapat `undefined`.
c.

```javascript
async function ambilProduk(id) {
  const response = await fetch(`/api/produk/${id}`);
  if (!response.ok) {
    throw new Error(`Produk ${id} gagal diambil (status ${response.status})`);
  }
  return await response.json();
}
```

## Soal 6

a. Sekitar **1000 ms** (500 + 500).
b.

```javascript
const [profil, pesanan] = await Promise.all([
  tunggu(500, "profil"),
  tunggu(500, "pesanan"),
]);
```

Sekitar **500 ms**.

c. Contoh:

- Login dulu untuk mendapatkan token, baru ambil data dengan token itu.
- Ambil data user, baru ambil pesanan berdasarkan `user.id`.
- Simpan pesanan, baru kirim email konfirmasi yang memuat nomor pesanan.

## Soal 7

Output: `[]`.

`forEach` memanggil ketiga callback `async`, tapi **tidak menunggu** satu pun. Setiap callback
langsung berhenti di `await` dan mengembalikan Promise yang diabaikan `forEach`. Baris
`console.log(hasil)` berjalan sebelum ada yang di-`push`. Isinya baru menjadi `[10, 20, 30]`
sekitar 50 ms kemudian, saat sudah terlambat.

```javascript
const hasil = [];
for (const n of [1, 2, 3]) {
  const x = await tunggu(50, n * 10);
  hasil.push(x);
}
console.log(hasil); // [10, 20, 30]
```

Versi bersamaan: `const hasil = await Promise.all([1, 2, 3].map((n) => tunggu(50, n * 10)));`

## Soal 8

```javascript
async function muatDashboard() {
  try {
    const [profil, notifikasi] = await Promise.all([
      ambilProfil(),
      ambilNotifikasi(),
    ]);
    return { profil, notifikasi };
  } catch (error) {
    console.log(`Gagal memuat dashboard: ${error.message}`);
    return null;
  }
}
```

Perhatikan `ambilProfil()` dan `ambilNotifikasi()` dipanggil (dengan tanda kurung) di dalam
array, sehingga keduanya mulai bersamaan, lalu `Promise.all` menunggu keduanya.
