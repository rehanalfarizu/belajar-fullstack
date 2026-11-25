# Kunci Jawaban: Class dan OOP

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

- **Class**: `Produk`, `ProdukDiskon`
- **Constructor**: `constructor(nama, harga)` di `Produk`
- **Method**: `hargaAkhir()`, `label()`
- **Inheritance**: `ProdukDiskon extends Produk`
- **Override**: `hargaAkhir()` di `ProdukDiskon` menimpa versi `Produk`

## Soal 2

```text
Kopi: Rp20000
Teh: Rp15000
true
false
```

`b.label()` memakai method `label` warisan `Produk`, tapi di dalamnya `this.hargaAkhir()`
memanggil versi `ProdukDiskon` (20000 − 25%). Produk biasa bukan produk diskon, jadi baris
terakhir `false`.

## Soal 3

a. 10000 + 27000 + 40000 = **77000**.

b. Setiap objek tahu cara menghitung `hargaAkhir`-nya sendiri. `reduce` hanya memanggil method
   dengan nama yang sama. Ini **polymorphism**. Kalau nanti ada `ProdukBundling` dengan aturan
   lain, `reduce` ini tidak perlu diubah.

## Soal 4

Error: `ReferenceError: Must call super constructor in derived class before accessing 'this'
or returning from derived constructor`.

Di class turunan, objek baru "dibentuk" oleh constructor induk. Sebelum `super(...)` dipanggil,
`this` belum ada, jadi `this.persen` tidak bisa diisi. Pindahkan `super(nama, harga)` ke baris
pertama.

## Soal 5

`menyala = true` tanpa `this.` tidak mengubah properti objek. Di dalam class (yang selalu
berjalan dalam *strict mode*), menulis ke variabel yang belum dibuat menghasilkan error
`ReferenceError: menyala is not defined`. Perbaikan: `this.menyala = true;`.

## Soal 6

```javascript
class Produk {
  // ...constructor dan method lain...

  static dariJSON(teks) {
    const data = JSON.parse(teks);
    return new Produk(data.nama, data.harga);
  }
}

const kopi = Produk.dariJSON('{"nama":"Kopi","harga":20000}');
```

Cocok dibuat static karena saat dipanggil **belum ada objek**. Tugasnya justru membuat objek
baru. Method ini milik "cetakan", bukan milik kue tertentu.

## Soal 7

Dengan properti biasa, kode mana pun bisa menulis `rekening.saldo = -500000` atau
`rekening.saldo = "seratus"`, dan tidak ada yang mencegahnya. Dengan `#saldo`, satu-satunya
jalan mengubah saldo adalah `setor` dan `tarik`, dan di sana aturannya dicek: jumlah harus
positif, saldo tidak boleh kurang dari nol, jumlah harus angka.

Contoh kesalahan yang dicegah: penarikan melebihi saldo, setoran negatif yang sebenarnya
penarikan terselubung, saldo berubah jadi teks karena input form tidak diubah ke angka.

## Soal 8

Contoh jawaban:

- **Encapsulation**: data dan aturan pengubahnya disatukan, dan data dilindungi dari
  perubahan sembarangan. Contoh: mesin ATM tidak membiarkanmu membuka brankas, hanya
  menyediakan tombol tarik tunai.
- **Inheritance**: class baru mewarisi sifat class yang sudah ada, lalu menambah atau
  mengubah sebagian. Contoh: akun admin adalah akun biasa ditambah hak mengelola user.
- **Polymorphism**: perintah yang sama dijalankan berbeda oleh objek berbeda. Contoh: perintah
  "bayar" diproses berbeda untuk transfer bank, e-wallet, dan kartu kredit.
- **Abstraction**: pemakai cukup tahu apa yang bisa dilakukan, tidak perlu tahu cara kerjanya.
  Contoh: pengemudi menginjak rem tanpa perlu tahu cara kerja sistem hidraulik.
