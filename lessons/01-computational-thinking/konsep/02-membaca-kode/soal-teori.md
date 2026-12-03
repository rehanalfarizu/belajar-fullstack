# Soal Teori: Membaca Kode

Jangan menjalankan kode apa pun. Tebak di kertas, pakai tabel telusur kalau perlu, lalu
cocokkan dengan [kunci jawaban](kunci-jawaban.md). Setelah itu boleh dijalankan untuk
membuktikan.

---

## Soal 1: Tebak output

```javascript
let a = 5;
let b = a;
a = a + 3;
console.log(a, b);
```

## Soal 2: Tabel telusur

```javascript
const daftar = [3, 7, 2, 9, 4];
let terbesar = daftar[0];

for (const angka of daftar) {
  if (angka > terbesar) {
    terbesar = angka;
  }
}

console.log(terbesar);
```

a. Buat tabel telusur (kolom: putaran, `angka`, `angka > terbesar`?, `terbesar`).
b. Apa yang ditampilkan?
c. Ringkas fungsi kode ini dalam satu kalimat.

## Soal 3: `return` atau `console.log`?

```javascript
function sapa(nama) {
  console.log("Halo " + nama);
}

const hasil = sapa("Rina");
console.log(hasil);
```

a. Ada berapa baris output, dan apa isinya?
b. Ubah fungsi `sapa` supaya `hasil` berisi teks `"Halo Rina"`.

## Soal 4: Fungsi tanpa nama yang jelas

```javascript
function x(teks) {
  let hasil = 0;
  for (const huruf of teks.toLowerCase()) {
    if ("aiueo".includes(huruf)) hasil++;
  }
  return hasil;
}
```

a. Apa hasil `x("Amikom")`? Dan `x("")`?
b. Ringkas fungsi ini dalam satu kalimat.
c. Usulkan nama yang lebih baik untuk fungsi `x` dan variabel `hasil`.

## Soal 5: Temukan bug

Fungsi ini seharusnya menghitung total belanja.

```javascript
function totalBelanja(keranjang) {
  let total = 0;
  for (let i = 1; i < keranjang.length; i++) {
    total += keranjang[i].harga * keranjang[i].jumlah;
  }
  return total;
}

console.log(
  totalBelanja([
    { harga: 10000, jumlah: 2 },
    { harga: 5000, jumlah: 1 },
  ]),
);
```

a. Berapa yang ditampilkan? Berapa seharusnya?
b. Di baris mana bug-nya, dan bagaimana memperbaikinya?

## Soal 6: Scope

```javascript
let pesan = "luar";

function ubah() {
  let pesan = "dalam";
  return pesan;
}

console.log(ubah(), pesan);
```

Apa output-nya? Jelaskan kenapa `pesan` di luar tidak berubah.

## Soal 7: Salinan atau rujukan?

```javascript
const keranjangA = ["buku"];
const keranjangB = keranjangA;
keranjangB.push("pulpen");
console.log(keranjangA.length);
```

Berapa yang ditampilkan? Jelaskan dengan analogi rumah dan alamat.

## Soal 8: Membaca pesan error

```text
TypeError: Cannot read properties of undefined (reading 'harga')
    at hitungSubtotal (/home/rina/kasir/hitung.js:8:30)
    at cetakStruk (/home/rina/kasir/struk.js:15:20)
    at Object.<anonymous> (/home/rina/kasir/index.js:4:1)
```

a. Di file dan baris mana error terjadi?
b. Apa yang sebenarnya `undefined`? (Tebak bentuk kodenya di baris itu.)
c. Fungsi mana yang memanggil `hitungSubtotal`, dan di baris berapa?
d. Sebutkan dua kemungkinan penyebab, dan apa yang akan kamu cek pertama kali.

## Soal 9: Membaca proyek

Kamu baru magang dan diminta memperbaiki bug "total pesanan salah" di sebuah API
Express. Strukturnya:

```text
src/
├── index.js
├── routes/pesanan.routes.js
├── controllers/pesanan.controller.js
├── services/pesanan.service.js
└── repositories/pesanan.repository.js
```

Urutkan file yang akan kamu baca, dan jelaskan singkat apa yang kamu cari di setiap file.
