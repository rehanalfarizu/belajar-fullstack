# Kunci Jawaban: Object dan Destructuring

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

```text
akun.kontak.email   → "budi@contoh.id"
akun["nama"]        → "Budi"
akun[k]             → 5
akun.k              → undefined   (mencari kunci bernama "k")
akun.peran[1]       → "kasir"
```

## Soal 2

```javascript
const { nama, saldo } = akun;                        // a
const { kontak: { email: emailAkun } } = akun;       // b
const { level = "basic" } = akun;                    // c
const { peran: [peranUtama] } = akun;                // d
```

Untuk d, `const [peranUtama] = akun.peran;` juga benar dan lebih mudah dibaca.

## Soal 3

```javascript
function sapaAkun({ nama, kontak: { email } }) {
  return `Halo ${nama} (${email})`;
}
```

## Soal 4

```text
100           saldo 0 dianggap falsy oleh ||, jadi diganti
0             ?? hanya mengganti null/undefined
belum diisi   telepon bernilai null
tidak ada     alamat tidak ada (undefined)
```

Kalau saldo 0 sah, pakai **`??`**. Dengan `||`, pengguna yang saldonya benar-benar 0 akan
melihat 100.

## Soal 5

- Baris 1: `undefined`. `?.` berhenti karena `akun.alamat` adalah `undefined`.
- Baris 2: **error** `TypeError: Cannot read properties of undefined (reading 'kota')`, dan
  program berhenti.

## Soal 6

Output: `Budi andi@contoh.id`.

Spread hanya menyalin lapis pertama. `nama` adalah teks, jadi `salinan.nama` adalah nilai
baru dan `akun.nama` tidak berubah. `kontak` adalah object, jadi `salinan.kontak` dan
`akun.kontak` menunjuk ke object yang **sama**. Mengubah email lewat salinan juga mengubah
milik `akun`.

Cara yang benar:

```javascript
const salinan = {
  ...akun,
  nama: "Andi",
  kontak: { ...akun.kontak, email: "andi@contoh.id" },
};
```

Atau `const salinan = structuredClone(akun);` lalu ubah sesukanya.

## Soal 7

`{ tema: "gelap", bahasa: "id", notifikasi: true }`.

Kalau urutannya dibalik (`{ ...pilihanUser, ...bawaan }`), `tema` dari `bawaan` menimpa
pilihan user, sehingga hasilnya `"terang"`. Pola yang benar: **bawaan dulu, pilihan user
belakangan**.

## Soal 8

```javascript
const habis = Object.entries(stok)
  .filter(([nama, jumlah]) => jumlah === 0)
  .map(([nama]) => nama);
// ["teh"]
```

Setiap isi dari `Object.entries` adalah array `[kunci, nilai]`, jadi langsung bisa dibongkar
di parameter.

## Soal 9

```text
false   dua object berbeda, walau isinya sama
true    x dan y menunjuk ke object yang sama
```
