# Kunci Bab 1. JavaScript Pertama

[Kembali ke materi](materi.md)

## Level 1

| Kode | Hasil | Kenapa |
|---|---|---|
| `10 + 5` | `15` | dua angka dijumlah |
| `"10" + 5` | `105` | salah satunya teks, jadi `+` menyambung |
| `10 - "5"` | `5` | `-` hanya untuk angka, jadi `"5"` diubah menjadi angka |

## Level 2

```js
console.log(document.title);
console.log(window.innerWidth);
console.log(new Date());
```

Di Node muncul `ReferenceError: document is not defined`: Node tidak punya halaman, jadi tidak ada
`document` dan `window`.

## Level 3

Urutan error yang muncul:

1. `SyntaxError: missing ) after argument list` di baris 4. **Kesalahan sintaks dilaporkan lebih dulu**,
   bahkan sebelum baris 1 jalan, karena JavaScript membaca seluruh file sebelum menjalankannya.
   Perbaikan: `console.log("Akhir");`
2. `ReferenceError: Selesai is not defined` di baris 2. Perbaikan: `console.log("Selesai");`
3. `TypeError: console.Log is not a function` di baris 3. JavaScript membedakan huruf besar dan kecil.
   Perbaikan: `console.log("Tengah");`

Pelajaran: `SyntaxError` = kode tidak bisa dibaca sama sekali. Error lain = kode bisa dibaca, tapi gagal
saat dijalankan di baris tertentu.
