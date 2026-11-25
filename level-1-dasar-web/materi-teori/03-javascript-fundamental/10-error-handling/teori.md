# Error Handling: Program yang Tidak Ambruk Saat Ada Masalah

> Waktu baca: 25 menit. Prasyarat: [class dan OOP](../09-class-dan-oop/teori.md) dan
> [async dan await](../08-async-dan-await/teori.md).

## Kenapa ini penting

Di dunia nyata, input pengguna salah ketik, server lain mati, file tidak ada, koneksi putus.
Program yang hanya diuji dengan data "manis" akan ambruk di hari pertama dipakai.

Error handling bukan soal membuat error hilang. Tujuannya dua:

1. **Pengguna** mendapat pesan yang jelas dan bisa melakukan sesuatu ("Email sudah terdaftar,
   silakan login").
2. **Developer** mendapat informasi yang cukup untuk memperbaiki penyebabnya.

Di API (Fase 3), setiap error yang ditangani dengan benar berubah menjadi status HTTP yang tepat
(400, 404, 409, 500). Di interview, pertanyaan "bagaimana kamu menangani error?" hampir pasti
muncul.

## Tiga jenis kesalahan

| Jenis | Kapan ketahuan | Contoh |
|---|---|---|
| **Syntax error** | Sebelum program jalan | Kurung kurawal kurang, salah ketik kata kunci |
| **Runtime error** | Saat program jalan, program berhenti | Membaca properti dari `undefined` |
| **Logic error** | Tidak pernah, kecuali kamu menguji | Diskon terhitung dua kali, hasil salah tanpa pesan |

Error handling mengurus jenis kedua. Jenis ketiga hanya ketahuan lewat tabel telusur dan tes.

Runtime error yang paling sering kamu temui:

| Nama | Artinya | Contoh penyebab |
|---|---|---|
| `TypeError` | Nilai dipakai dengan cara yang tidak cocok dengan tipenya | `undefined.nama`, memanggil sesuatu yang bukan fungsi |
| `ReferenceError` | Variabel tidak dikenal | Salah ketik nama variabel, lupa `this.` |
| `SyntaxError` (saat jalan) | Teks tidak bisa diurai | `JSON.parse` dengan JSON yang rusak |
| `RangeError` | Nilai di luar batas yang diizinkan | `new Array(-1)` |

## Melempar error: `throw`

Kalau fungsimu menerima sesuatu yang tidak bisa diproses, **lempar error** dengan pesan yang
jelas, alih-alih mengembalikan nilai aneh.

```javascript
function bagi(a, b) {
  if (b === 0) {
    throw new Error("Pembagi tidak boleh nol");
  }
  return a / b;
}
```

`throw` langsung menghentikan fungsi, seperti `return`, tapi "melempar" masalahnya ke yang
memanggil.

## Menangkap error: `try`, `catch`, `finally`

```javascript
try {
  const hasil = bagi(10, 0);
  console.log("hasil", hasil);   // tidak dijalankan
} catch (error) {
  console.log("tangkap:", error.message);
} finally {
  console.log("finally");        // selalu dijalankan
}
// tangkap: Pembagi tidak boleh nol
// finally
```

- `try`: kode yang mungkin gagal.
- `catch (error)`: dijalankan kalau ada error di `try`. Objek `error` punya `name`, `message`,
  dan `stack` (jejak pemanggilan).
- `finally`: **selalu** dijalankan, berhasil atau gagal, bahkan kalau `try` memakai `return`.
  Cocok untuk "beres-beres": menutup koneksi, mematikan indikator *loading*.

## Error buatan sendiri

`Error` biasa hanya membawa pesan. Kalau program perlu **membedakan** jenis masalah (stok habis
→ tawarkan produk lain; input salah → tampilkan di form; server mati → coba lagi nanti), buat
class error sendiri:

```javascript
class StokHabisError extends Error {
  constructor(namaProduk) {
    super(`Stok ${namaProduk} habis`); // pesan untuk Error induk
    this.name = "StokHabisError";      // supaya mudah dikenali di log
    this.produk = namaProduk;          // data tambahan
  }
}

function beli(stok, nama) {
  if (typeof nama !== "string" || nama === "") {
    throw new TypeError("Nama produk wajib teks");
  }
  if ((stok[nama] ?? 0) <= 0) {
    throw new StokHabisError(nama);
  }
  return `Berhasil membeli ${nama}`;
}
```

Lalu tangani sesuai jenisnya dengan `instanceof`:

```javascript
try {
  console.log(beli({ kopi: 2, teh: 0 }, "teh"));
} catch (error) {
  if (error instanceof StokHabisError) {
    console.log("Maaf:", error.message);       // masalah yang wajar, beri tahu pengguna
  } else if (error instanceof TypeError) {
    console.log("Input salah:", error.message);
  } else {
    throw error;                                // tidak dikenal: lempar lagi
  }
}
```

Baris `throw error` di akhir penting. Jangan menelan error yang tidak kamu pahami. Biarkan
naik ke tempat yang tahu harus berbuat apa, atau setidaknya tercatat.

## Error di kode asinkron

Dengan `await`, error dari Promise yang gagal bisa ditangkap dengan `try/catch` biasa:

```javascript
async function muatData() {
  try {
    const data = await ambilDariServer();
    return data;
  } catch (error) {
    console.log("Gagal memuat:", error.message);
    return null;
  }
}
```

Tanpa `await`, `try/catch` **tidak** menangkap apa pun, karena error terjadi setelah blok `try`
selesai. Promise yang gagal tanpa ditangkap menghasilkan *unhandled rejection*, dan di Node
versi baru, program langsung berhenti.

## Di mana menangkap error?

Jangan memasang `try/catch` di setiap fungsi. Aturan praktis:

- **Fungsi kecil** (logika, perhitungan): **lempar** error kalau input tidak bisa diproses.
- **Batas program** (tempat bertemu pengguna atau dunia luar): **tangkap** dan putuskan
  responsnya. Contoh: menu di program terminal, route handler di Express, fungsi yang dipanggil
  tombol di React.

Dengan begitu logika tetap bersih, dan semua keputusan "apa yang ditampilkan ke pengguna" ada
di satu tempat.

## Pesan untuk siapa?

| Untuk pengguna | Untuk developer (log) |
|---|---|
| "Email sudah terdaftar. Silakan login." | `DuplicateEmailError: rina@contoh.id at register (auth.service.js:42)` |
| Tidak memuat detail teknis | Selengkap mungkin: jenis, pesan, data, jejak |
| Memberi tahu apa yang bisa dilakukan | Memberi tahu di mana dan kenapa |

Menampilkan pesan error mentah ke pengguna ("TypeError: Cannot read properties of
undefined") membingungkan, dan kadang membocorkan informasi yang tidak boleh terlihat
(struktur database, lokasi file di server).

## Kesalahan umum

- **`catch` kosong**: `catch (e) {}`. Error hilang tanpa jejak, bug jadi misteri.
- **Melempar teks**: `throw "gagal"`. Tidak ada `stack`, tidak bisa dicek dengan `instanceof`.
  Selalu `throw new Error(...)`.
- **`try/catch` tanpa `await`** di kode asinkron.
- **Menangkap semua error lalu menganggapnya satu jenis**: semua kegagalan ditampilkan
  "Password salah", padahal servernya yang mati.
- **Lupa `this.name`** di error buatan sendiri, sehingga log hanya menulis "Error".

## Ringkasan

- Tiga jenis kesalahan: syntax, runtime, logic. Error handling mengurus runtime.
- `throw new Error("pesan jelas")` di fungsi kecil; `try/catch/finally` di batas program.
- Error buatan sendiri: `extends Error`, panggil `super(pesan)`, isi `this.name`. Bedakan dengan
  `instanceof`, dan lempar ulang yang tidak dikenal.
- Kode asinkron: `await` di dalam `try`.
- Pesan ramah untuk pengguna, detail lengkap untuk log.

## Lanjut

- Praktikum: [error handling](../../../materi-praktikum/03-latihan-javascript/soal/10-error-handling.md).
- Baca ulang [problem solving dan debugging](../../../../level-0-dasar-engineering/materi-teori/00-cara-berpikir-programmer/03-problem-solving-dan-debugging/teori.md):
  error yang ditangani dengan benar membuat debugging jauh lebih cepat.
- Topik berikutnya: [DOM dan event](../11-dom-dan-event/teori.md).
