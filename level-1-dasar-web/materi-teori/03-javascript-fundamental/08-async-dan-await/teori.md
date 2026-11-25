# Async dan Await: Menunggu Tanpa Membuat Program Berhenti

> Waktu baca: 30 menit. Topik ini sering terasa abstrak. Baca dua kali, dan jalankan semua
> contoh sambil memperhatikan **urutan** output.
>
> Prasyarat: [callback dan higher-order function](../07-callback-dan-higher-order/teori.md).

## Kenapa ini penting

Beberapa pekerjaan butuh waktu: mengambil data dari server, membaca file, menulis ke
database. Kalau program **diam menunggu** setiap pekerjaan seperti itu, halaman web membeku
dan server hanya bisa melayani satu orang dalam satu waktu.

JavaScript memecahkannya dengan kode **asinkron**: mulai pekerjaannya, kerjakan hal lain,
lalu lanjutkan saat hasilnya datang. Setiap `fetch` di React dan setiap query database di
Express memakai ini. Kalau topik ini belum paham, Fase 3 dan 4 akan terasa seperti sihir yang
kadang berhasil, kadang tidak.

## Analogi: pesan makanan di food court

Kamu memesan, lalu kasir memberi **alat getar** (*buzzer*). Kamu tidak berdiri menunggu di
depan kasir; kamu duduk, main HP, ngobrol. Saat alat bergetar, kamu ambil makanannya.

- Alat getar = **Promise**: janji bahwa hasilnya akan ada nanti.
- Bergetar karena makanan siap = Promise **berhasil** (*fulfilled*).
- Bergetar karena bahan habis = Promise **gagal** (*rejected*).
- Sebelum bergetar = Promise **menunggu** (*pending*).

## Promise

```javascript
function ambilSaldo(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("ID tidak valid")); // gagal
      } else {
        resolve(150000);                      // berhasil, dengan nilainya
      }
    }, 100);
  });
}

const janji = ambilSaldo(1);
console.log(janji); // Promise { <pending> }  ← belum ada saldonya!
```

Fungsi asinkron **tidak** mengembalikan hasilnya langsung. Ia mengembalikan Promise. Untuk
mendapatkan isinya, kamu harus menunggu.

Kamu jarang membuat Promise sendiri dengan `new Promise`. Lebih sering kamu **memakai**
Promise yang dibuat orang lain: `fetch`, query database, membaca file.

## Cara lama: `.then()` dan `.catch()`

```javascript
ambilSaldo(1)
  .then((saldo) => console.log("saldo:", saldo))
  .catch((error) => console.log("gagal:", error.message))
  .finally(() => console.log("selesai"));
```

`.then` dijalankan kalau berhasil, `.catch` kalau gagal, `.finally` selalu dijalankan. Bentuk
ini masih banyak di kode lama dan dokumentasi, jadi kamu perlu bisa membacanya.

## Cara modern: `async` dan `await`

```javascript
async function tampilkanSaldo(id) {
  try {
    const saldo = await ambilSaldo(id);
    console.log("saldo:", saldo);
  } catch (error) {
    console.log("gagal:", error.message);
  } finally {
    console.log("selesai");
  }
}

await tampilkanSaldo(1); // saldo: 150000, selesai
await tampilkanSaldo(0); // gagal: ID tidak valid, selesai
```

- `await` berarti "tunggu Promise ini selesai, lalu berikan isinya". Kodenya terbaca dari atas
  ke bawah seperti kode biasa.
- `await` hanya boleh dipakai di dalam fungsi `async` (atau di tingkat paling luar file
  modul `.mjs`).
- Fungsi `async` **selalu** mengembalikan Promise, bahkan kalau isinya `return 5`.
- Error di Promise yang di-`await` bisa ditangkap dengan `try/catch` biasa.

## `fetch`: mengambil data dari server

```javascript
async function ambilArtikel(id) {
  const response = await fetch(`https://contoh.id/api/artikel/${id}`);

  if (!response.ok) {
    throw new Error(`Gagal mengambil artikel: status ${response.status}`);
  }

  const artikel = await response.json(); // membaca isi juga asinkron
  return artikel;
}
```

Dua hal yang sering terlewat:

1. **Ada dua `await`.** Yang pertama menunggu jawaban server datang, yang kedua menunggu
   isinya selesai dibaca dan diubah dari JSON.
2. **`fetch` tidak gagal untuk status 404 atau 500.** Server menjawab, jadi bagi `fetch`
   itu "berhasil". `fetch` hanya gagal kalau tidak ada jawaban sama sekali (internet mati,
   server tidak ada). Karena itu `response.ok` **wajib** dicek sendiri.

| Situasi | `fetch` | `response.ok` | `response.status` |
|---|---|---|---|
| Data ada | berhasil | `true` | 200 |
| Data tidak ada | **berhasil** | `false` | 404 |
| Server tidak bisa dihubungi | **gagal** (`TypeError: fetch failed`) | | |

## Berurutan atau bersamaan?

```javascript
// berurutan: total sekitar 600 ms
const a = await tunggu(300, "A");
const b = await tunggu(300, "B");

// bersamaan: total sekitar 300 ms
const [c, d] = await Promise.all([tunggu(300, "C"), tunggu(300, "D")]);
```

(`tunggu(ms, nilai)` di sini adalah Promise sederhana yang selesai setelah `ms` milidetik.)

Kalau dua pekerjaan **tidak saling bergantung** (misalnya mengambil data profil dan data
pesanan), jalankan bersamaan dengan `Promise.all`. Kalau yang kedua butuh hasil yang pertama
(misalnya ambil user dulu, lalu ambil pesanan milik user itu), harus berurutan.

`Promise.all` gagal **seluruhnya** kalau satu saja Promise di dalamnya gagal.

## Urutan sebenarnya

```javascript
console.log("1");
setTimeout(() => console.log("4"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("2");
// 1, 2, 3, 4
```

Gambaran sederhananya: JavaScript menjalankan semua kode biasa sampai habis (1, 2). Setelah
itu, ia menjalankan callback dari Promise yang sudah selesai (3), baru kemudian callback
dari timer (4). Kamu tidak perlu menghafal detailnya. Yang penting: **kode setelah pekerjaan
asinkron tidak menunggu**, kecuali kamu memakai `await`.

## Kesalahan umum

- **Lupa `await`.** Hasilnya `Promise { <pending> }`, dan `data.nama` menjadi `undefined`.
- **Tidak mengecek `response.ok`.** Halaman 404 dianggap data yang benar.
- **Lupa `await response.json()`.**
- **`await` di dalam `forEach`.** `forEach` tidak menunggu callback `async`, jadi kode
  setelahnya berjalan sebelum datanya ada. Pakai `for...of` (berurutan) atau
  `Promise.all` dengan `map` (bersamaan).
- **Tidak ada `try/catch`.** Satu jaringan putus, seluruh program berhenti.
- **Semua `await` berurutan** padahal pekerjaannya tidak saling bergantung.

## Ringkasan

- Fungsi asinkron mengembalikan **Promise**: pending, lalu fulfilled atau rejected.
- `async/await` + `try/catch/finally` untuk membaca dan menangani hasilnya.
- `fetch`: dua `await`, dan selalu cek `response.ok`.
- `Promise.all` untuk pekerjaan yang tidak saling bergantung.
- Jangan `await` di dalam `forEach`.

## Lanjut

- Praktikum: [async await](../../../materi-praktikum/03-latihan-javascript/soal/08-async-await.md).
- Topik berikutnya: [Class dan OOP](../09-class-dan-oop/teori.md).
