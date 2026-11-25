# Class dan OOP: Menyatukan Data dan Perilaku

> Waktu baca: 25 menit. Prasyarat: [object dan destructuring](../06-object-dan-destructuring/teori.md).

## Kenapa ini penting

Sampai sekarang, data (object) dan fungsi yang mengolahnya terpisah. Untuk program kecil itu
tidak masalah. Saat program membesar, kamu mulai punya banyak fungsi seperti `hitungBiayaMotor`,
`hitungBiayaMobil`, `hitungBiayaTruk`, dan bingung data mana dipakai fungsi mana.

**OOP** (*Object-Oriented Programming*) mengelompokkan data dan perilakunya menjadi satu
**objek**. Laravel (Model, Controller), banyak library Node, dan pertanyaan interview ("jelaskan
empat pilar OOP") memakai cara berpikir ini. Di React modern, class jarang dipakai, tapi
konsepnya tetap muncul.

## Analogi: cetakan kue

- **Class** = cetakan. Menentukan bentuk: kue ini punya rasa, ukuran, dan bisa dipotong.
- **Object** (*instance*) = kue yang dicetak. Banyak kue dari satu cetakan, masing-masing
  dengan rasa sendiri.

## Membuat class

```javascript
class Kendaraan {
  constructor(plat, jamMasuk) {
    this.plat = plat;         // data milik setiap objek
    this.jamMasuk = jamMasuk;
  }

  durasiJam(jamKeluar) {      // perilaku (method)
    return Math.max(1, Math.ceil(jamKeluar - this.jamMasuk));
  }

  tarifPerJam() {
    return 2000;
  }

  hitungBiaya(jamKeluar) {
    return this.durasiJam(jamKeluar) * this.tarifPerJam();
  }
}

const motor = new Kendaraan("AB 1234 XY", 8);
console.log(motor.plat);             // "AB 1234 XY"
console.log(motor.hitungBiaya(10.5)); // 6000  (3 jam × 2000)
```

| Bagian | Fungsi |
|---|---|
| `class Kendaraan` | Nama cetakan, diawali huruf besar |
| `constructor(...)` | Dijalankan sekali saat objek dibuat dengan `new` |
| `this` | "Objek ini", objek yang sedang dipakai |
| Method (`hitungBiaya`) | Fungsi milik objek, bisa membaca datanya lewat `this` |
| `new Kendaraan(...)` | Membuat satu objek dari cetakan |

## Inheritance: mewarisi dan mengubah

Mobil adalah kendaraan, dengan tarif berbeda dan data tambahan.

```javascript
class Mobil extends Kendaraan {
  constructor(plat, jamMasuk, jumlahRoda = 4) {
    super(plat, jamMasuk);      // jalankan constructor Kendaraan dulu
    this.jumlahRoda = jumlahRoda;
  }

  tarifPerJam() {               // menimpa (override) method induk
    return 5000;
  }
}

const mobil = new Mobil("AB 9 ZZ", 8);
console.log(mobil.hitungBiaya(10.5)); // 15000  (3 jam × 5000)
```

- `extends` = `Mobil` mewarisi semua data dan method `Kendaraan`.
- `super(...)` **wajib** dipanggil di constructor kelas turunan, **sebelum** memakai `this`.
  Kalau tidak, error `Must call super constructor...`.
- `Mobil` tidak menulis ulang `hitungBiaya`. Method itu diwarisi, dan saat memanggil
  `this.tarifPerJam()`, yang dipakai adalah versi milik `Mobil`.

## Polymorphism: satu perintah, perilaku berbeda

```javascript
for (const k of [motor, mobil]) {
  console.log(k.plat, k.hitungBiaya(12));
}
// AB 1234 XY 8000
// AB 9 ZZ 20000
```

Kode perulangan tidak peduli apakah `k` motor atau mobil. Ia hanya memanggil `hitungBiaya`,
dan setiap objek menghitung dengan caranya sendiri. Kalau besok ada `Truk`, perulangan ini
tidak perlu diubah.

Untuk mengecek jenis objek: `mobil instanceof Mobil` (`true`), `mobil instanceof Kendaraan`
(`true`, karena mobil juga kendaraan).

## Static method: milik class, bukan objek

```javascript
class Kendaraan {
  // ...
  static dariTeks(teks) {
    const [plat, jam] = teks.split(";");
    return new Kendaraan(plat, Number(jam));
  }
}

const k = Kendaraan.dariTeks("AB 77 QQ;9");
```

`static` dipanggil dari nama class (`Kendaraan.dariTeks`), bukan dari objek. Cocok untuk fungsi
pembantu yang berhubungan dengan class tapi tidak butuh data objek tertentu, misalnya membuat
objek dari teks atau JSON.

## Encapsulation: menyembunyikan data

```javascript
class Rekening {
  #saldo = 0; // # = privat: hanya bisa diakses di dalam class

  setor(jumlah) {
    if (jumlah <= 0) throw new Error("Jumlah harus positif");
    this.#saldo += jumlah;
  }

  get saldo() {
    return this.#saldo; // boleh dibaca, tapi lewat pintu yang kita sediakan
  }
}

const r = new Rekening();
r.setor(50000);
console.log(r.saldo); // 50000
```

Kode di luar class tidak bisa menulis `r.#saldo = 999999` (langsung *SyntaxError*). Satu-satunya
cara mengubah saldo adalah lewat `setor`, yang memeriksa aturannya. Data terlindungi dari
perubahan sembarangan.

## Empat pilar OOP (bahan interview)

| Pilar | Arti singkat | Contoh di atas |
|---|---|---|
| **Encapsulation** | Data dan perilaku disatukan; data dilindungi | `#saldo` hanya lewat `setor` |
| **Inheritance** | Class turunan mewarisi class induk | `Mobil extends Kendaraan` |
| **Polymorphism** | Satu perintah, perilaku berbeda per objek | `hitungBiaya` untuk motor dan mobil |
| **Abstraction** | Pemakai cukup tahu "apa", tidak perlu "bagaimana" | Pemanggil cukup `hitungBiaya(jam)` |

## Jebakan `this`

```javascript
class Tombol {
  constructor(label) {
    this.label = label;
  }
  klik() {
    return `diklik: ${this.label}`;
  }
}

const t = new Tombol("Simpan");
t.klik();             // "diklik: Simpan"

const lepas = t.klik;
lepas();              // TypeError: Cannot read properties of undefined (reading 'label')
```

`this` ditentukan oleh **cara fungsi dipanggil**, bukan tempat ia ditulis. `t.klik()` dipanggil
lewat `t`, jadi `this` adalah `t`. `lepas()` dipanggil tanpa objek, jadi `this` kosong. Ini
sering terjadi saat method dikirim sebagai callback. Solusinya bungkus dengan arrow function:
`() => t.klik()`.

## Kapan memakai class?

- **Pakai** saat ada banyak objek sejenis dengan data dan aturan sendiri (kendaraan, rekening,
  produk dengan aturan diskon), atau saat framework memintanya (Laravel, beberapa library Node).
- **Tidak perlu** untuk data sederhana yang hanya disimpan dan ditampilkan. Object biasa dan
  fungsi sudah cukup, dan itulah gaya yang dominan di React.

## Kesalahan umum

- **Lupa `new`**: `Kendaraan("AB 1", 8)` langsung error.
- **Memakai `this` sebelum `super()`** di class turunan.
- **Lupa `this.`** di dalam method: menulis `plat` alih-alih `this.plat`.
- **Mengirim method sebagai callback** tanpa dibungkus, sehingga `this` hilang.
- **Inheritance terlalu dalam** (A → B → C → D). Sulit dilacak; dua tingkat biasanya cukup.

## Ringkasan

- Class = cetakan; object = hasil cetakan, dibuat dengan `new`.
- `constructor` mengisi data, method mengolahnya, `this` = objek yang sedang dipakai.
- `extends` + `super` untuk mewarisi; method boleh ditimpa.
- `static` milik class; `#field` privat.
- Empat pilar: encapsulation, inheritance, polymorphism, abstraction.

## Lanjut

- Praktikum: [class OOP](../../../materi-praktikum/03-latihan-javascript/soal/09-class-oop.md).
- Topik berikutnya: [Error handling](../10-error-handling/teori.md).
