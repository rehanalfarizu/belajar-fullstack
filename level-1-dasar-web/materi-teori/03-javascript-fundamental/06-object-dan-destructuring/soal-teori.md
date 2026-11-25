# Soal Teori: Object dan Destructuring

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

```javascript
const akun = {
  id: 5,
  nama: "Budi",
  kontak: { email: "budi@contoh.id", telepon: null },
  peran: ["admin", "kasir"],
  saldo: 0,
};
```

---

## Soal 1: Mengakses

Tulis hasil setiap ekspresi:

```javascript
akun.kontak.email;
akun["nama"];
const k = "id";
akun[k];
akun.k;
akun.peran[1];
```

## Soal 2: Destructuring

Tulis satu baris destructuring untuk mendapatkan:

a. Variabel `nama` dan `saldo`
b. Variabel `emailAkun` berisi email (pakai alias)
c. Variabel `level` dengan nilai bawaan `"basic"` (properti ini tidak ada di `akun`)
d. Variabel `peranUtama` berisi peran pertama

## Soal 3: Parameter

Tulis fungsi `sapaAkun` yang memakai destructuring di parameternya dan mengembalikan
`"Halo Budi (budi@contoh.id)"` saat dipanggil `sapaAkun(akun)`.

## Soal 4: `??` atau `||`

```javascript
console.log(akun.saldo || 100);
console.log(akun.saldo ?? 100);
console.log(akun.kontak.telepon ?? "belum diisi");
console.log(akun.alamat ?? "tidak ada");
```

Kalau saldo 0 adalah nilai yang sah, mana yang benar untuk menampilkan saldo?

## Soal 5: Optional chaining

```javascript
console.log(akun.alamat?.kota);
console.log(akun.alamat.kota);
```

Apa yang terjadi pada setiap baris?

## Soal 6: Salinan dangkal

```javascript
const salinan = { ...akun };
salinan.nama = "Andi";
salinan.kontak.email = "andi@contoh.id";
console.log(akun.nama, akun.kontak.email);
```

Apa output-nya? Jelaskan kenapa satu berubah dan satu tidak. Tulis cara membuat salinan yang
mengganti email tanpa mengubah `akun`.

## Soal 7: Menggabungkan

```javascript
const bawaan = { tema: "terang", bahasa: "id", notifikasi: true };
const pilihanUser = { tema: "gelap" };
const pengaturan = { ...bawaan, ...pilihanUser };
```

Apa isi `pengaturan`? Apa yang terjadi kalau urutan spread dibalik?

## Soal 8: Object menjadi array

```javascript
const stok = { kopi: 12, teh: 0, susu: 5 };
```

Tulis kode untuk mendapatkan array nama barang yang stoknya habis (`["teh"]`), memakai
`Object.entries`.

## Soal 9: Perbandingan

```javascript
console.log({ a: 1 } === { a: 1 });
const x = { a: 1 };
const y = x;
console.log(x === y);
```
