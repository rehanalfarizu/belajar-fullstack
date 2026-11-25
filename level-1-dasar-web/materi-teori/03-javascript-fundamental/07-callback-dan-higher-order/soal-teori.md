# Soal Teori: Callback dan Higher-Order Function

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Fungsi atau hasilnya?

```javascript
function salam() {
  return "Halo";
}

const a = salam;
const b = salam();
console.log(typeof a, typeof b);
```

## Soal 2: Callback

```javascript
function terapkan(daftar, aksi) {
  const hasil = [];
  for (const isi of daftar) {
    hasil.push(aksi(isi));
  }
  return hasil;
}

console.log(terapkan([1, 2, 3], (n) => n + 1));
console.log(terapkan(["a", "b"], (h) => h.toUpperCase()));
```

a. Apa output-nya?
b. Method array bawaan apa yang perilakunya sama dengan `terapkan`?

## Soal 3: Bentuk arrow function

Mana yang mengembalikan `10` saat dipanggil dengan `5`? Mana yang tidak, dan kenapa?

```javascript
const f1 = (n) => n * 2;
const f2 = (n) => { n * 2; };
const f3 = (n) => { return n * 2; };
const f4 = n => n * 2;
```

## Soal 4: Mengembalikan object

```javascript
const buatUser = (nama) => { nama: nama };
console.log(buatUser("Rina"));
```

Apa output-nya? Perbaiki supaya hasilnya `{ nama: "Rina" }`.

## Soal 5: Fungsi pabrik

```javascript
function buatPengali(faktor) {
  return (n) => n * faktor;
}

const kaliDua = buatPengali(2);
const kaliSepuluh = buatPengali(10);
console.log(kaliDua(7), kaliSepuluh(7), buatPengali(3)(4));
```

## Soal 6: Closure

```javascript
function buatAntrean() {
  let nomor = 0;
  return () => {
    nomor += 1;
    return `A${nomor}`;
  };
}

const loketA = buatAntrean();
const loketB = buatAntrean();
console.log(loketA(), loketA(), loketB(), loketA());
```

Apa output-nya? Kenapa `loketB` tidak melanjutkan nomor `loketA`?

## Soal 7: Urutan dengan `setTimeout`

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
```

Tulis urutan output-nya dan jelaskan.

## Soal 8: Bug di React (konsep)

Seorang teman menulis tombol hapus di React:

```jsx
<button onClick={hapusProduk(produk.id)}>Hapus</button>
```

Semua produk langsung terhapus begitu halaman dibuka, padahal belum ada tombol yang diklik.
Jelaskan kenapa, dan tulis versi yang benar.

## Soal 9: Tulis higher-order function

Tulis fungsi `cariPertama(daftar, syarat)` yang mengembalikan isi **pertama** yang membuat
`syarat(isi)` bernilai `true`, atau `undefined` kalau tidak ada. Jangan memakai method `find`.
