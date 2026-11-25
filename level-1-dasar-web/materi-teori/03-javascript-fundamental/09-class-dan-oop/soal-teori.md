# Soal Teori: Class dan OOP

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

```javascript
class Produk {
  constructor(nama, harga) {
    this.nama = nama;
    this.harga = harga;
  }

  hargaAkhir() {
    return this.harga;
  }

  label() {
    return `${this.nama}: Rp${this.hargaAkhir()}`;
  }
}

class ProdukDiskon extends Produk {
  constructor(nama, harga, persen) {
    super(nama, harga);
    this.persen = persen;
  }

  hargaAkhir() {
    return this.harga - (this.harga * this.persen) / 100;
  }
}
```

---

## Soal 1: Istilah

Dari kode di atas, tunjukkan contoh untuk: class, constructor, method, inheritance, override.

## Soal 2: Tebak output

```javascript
const a = new Produk("Kopi", 20000);
const b = new ProdukDiskon("Teh", 20000, 25);

console.log(a.label());
console.log(b.label());
console.log(b instanceof Produk);
console.log(a instanceof ProdukDiskon);
```

## Soal 3: Polymorphism

```javascript
const keranjang = [
  new Produk("Roti", 10000),
  new ProdukDiskon("Susu", 30000, 10),
  new ProdukDiskon("Keju", 50000, 20),
];

const total = keranjang.reduce((t, p) => t + p.hargaAkhir(), 0);
console.log(total);
```

a. Berapa `total`?
b. Jelaskan kenapa kode `reduce` tidak perlu tahu jenis produknya.

## Soal 4: `super`

Seorang teman menulis constructor `ProdukDiskon` seperti ini:

```javascript
constructor(nama, harga, persen) {
  this.persen = persen;
  super(nama, harga);
}
```

Apa yang terjadi saat `new ProdukDiskon("Teh", 20000, 25)` dijalankan? Kenapa?

## Soal 5: Lupa `this`

```javascript
class Lampu {
  constructor() {
    this.menyala = false;
  }
  nyalakan() {
    menyala = true;
  }
}
```

Apa masalahnya, dan apa yang terjadi saat `nyalakan()` dipanggil?

## Soal 6: Static

Tambahkan static method `Produk.dariJSON(teks)` yang menerima teks
`'{"nama":"Kopi","harga":20000}'` dan mengembalikan objek `Produk`. Kenapa method ini cocok
dibuat static?

## Soal 7: Encapsulation

Kenapa menyimpan saldo sebagai `#saldo` dengan method `setor` dan `tarik` lebih aman daripada
properti biasa `this.saldo` yang bisa diubah siapa saja? Berikan contoh kesalahan yang bisa
dicegah.

## Soal 8: Empat pilar

Jelaskan keempat pilar OOP dengan kata-katamu sendiri, masing-masing satu kalimat dan satu
contoh di luar kode di atas.
