# Soal Teori: Async dan Await

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

Untuk soal-soal di bawah, anggap fungsi ini sudah ada:

```javascript
function tunggu(ms, nilai) {
  return new Promise((resolve) => setTimeout(() => resolve(nilai), ms));
}
```

---

## Soal 1: Analogi

Jelaskan tiga keadaan Promise (pending, fulfilled, rejected) dengan analogi pesan makanan di
food court atau analogi lain buatanmu sendiri.

## Soal 2: Lupa `await`

```javascript
async function ambilNama() {
  return "Rina";
}

const nama = ambilNama();
console.log(nama);
```

Apa yang ditampilkan? Bagaimana cara mendapatkan teks `"Rina"`?

## Soal 3: Urutan output

```javascript
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
```

## Soal 4: Urutan dengan `await`

```javascript
async function proses() {
  console.log("mulai");
  const x = await tunggu(100, 5);
  console.log("dapat", x);
  return x * 2;
}

proses().then((hasil) => console.log("hasil", hasil));
console.log("di luar");
```

Tulis urutan semua output.

## Soal 5: `fetch` dan 404

```javascript
async function ambilProduk(id) {
  const response = await fetch(`/api/produk/${id}`);
  const data = await response.json();
  return data;
}
```

Produk id 999 tidak ada, dan server menjawab status 404 dengan isi `{ "pesan": "tidak
ditemukan" }`.

a. Apakah `ambilProduk(999)` melempar error?
b. Apa yang dikembalikan?
c. Perbaiki fungsinya supaya produk yang tidak ada menghasilkan error yang jelas.

## Soal 6: Berurutan atau bersamaan?

```javascript
const profil = await tunggu(500, "profil");
const pesanan = await tunggu(500, "pesanan");
```

a. Kira-kira berapa lama totalnya?
b. Kalau keduanya tidak saling bergantung, tulis ulang supaya lebih cepat. Berapa lama
   totalnya sekarang?
c. Berikan contoh nyata dua pekerjaan yang **harus** berurutan.

## Soal 7: `forEach` dan `async`

```javascript
const hasil = [];
[1, 2, 3].forEach(async (n) => {
  const x = await tunggu(50, n * 10);
  hasil.push(x);
});
console.log(hasil);
```

Apa yang ditampilkan? Kenapa? Tulis versi yang benar dengan `for...of`.

## Soal 8: Menangani error

Tulis fungsi `async` bernama `muatDashboard` yang:

- Memanggil `ambilProfil()` dan `ambilNotifikasi()` (keduanya mengembalikan Promise)
  **bersamaan**.
- Kalau berhasil, mengembalikan `{ profil, notifikasi }`.
- Kalau salah satu gagal, menampilkan `"Gagal memuat dashboard: <pesan error>"` dan
  mengembalikan `null`.
