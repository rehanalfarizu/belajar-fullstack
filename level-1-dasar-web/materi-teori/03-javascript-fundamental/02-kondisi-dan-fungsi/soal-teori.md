# Soal Teori: Kondisi dan Fungsi

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Benar atau salah?

`const n = 12;`. Tentukan hasil setiap ekspresi:

a. `n > 10 && n < 12`
b. `n > 10 || n < 0`
c. `!(n % 2 === 0)`
d. `n === "12"`
e. `n == "12"`

## Soal 2: Falsy

Mana yang menampilkan "masuk"?

```javascript
if (0) console.log("a masuk");
if ("0") console.log("b masuk");
if ("") console.log("c masuk");
if (" ") console.log("d masuk");
if ([]) console.log("e masuk");
if (null) console.log("f masuk");
```

## Soal 3: Urutan `else if`

```javascript
function kategoriUmur(umur) {
  if (umur >= 0) return "anak";
  else if (umur >= 13) return "remaja";
  else if (umur >= 18) return "dewasa";
  return "tidak valid";
}
```

a. Apa hasil `kategoriUmur(25)`?
b. Perbaiki fungsinya supaya 0–12 anak, 13–17 remaja, 18 ke atas dewasa, dan negatif
   tidak valid.

## Soal 4: `switch` tanpa `break`

```javascript
let poin = 0;
const peringkat = 2;

switch (peringkat) {
  case 1:
    poin += 100;
  case 2:
    poin += 50;
  case 3:
    poin += 25;
    break;
  default:
    poin += 0;
}

console.log(poin);
```

Apa output-nya? Berapa seharusnya kalau tujuannya peringkat 2 mendapat 50 poin?

## Soal 5: Ternary

Ubah menjadi satu baris dengan operator ternary:

```javascript
let ongkir;
if (totalBelanja >= 100000) {
  ongkir = 0;
} else {
  ongkir = 15000;
}
```

## Soal 6: `return`

```javascript
function cek(n) {
  if (n > 0) {
    return "positif";
    console.log("ini dijalankan?");
  }
  return "bukan positif";
}

console.log(cek(5));
console.log(cek(-3));
```

Apa output-nya? Apakah teks "ini dijalankan?" pernah muncul?

## Soal 7: Parameter bawaan

```javascript
function diskon(harga, persen = 10) {
  return harga - (harga * persen) / 100;
}

console.log(diskon(50000));
console.log(diskon(50000, 20));
console.log(diskon(50000, 0));
```

## Soal 8: Tulis fungsi

Tulis fungsi `ongkir(berat, kota)` dengan aturan:

- Berat dalam kg. Berat ≤ 0 atau bukan angka → kembalikan `null`.
- Kota `"Jogja"`: Rp10.000 per kg. Kota lain: Rp18.000 per kg.
- Berat dibulatkan ke atas (1,2 kg dihitung 2 kg).

Pakai pola guard clause. Tulis juga tiga contoh pemanggilan beserta hasil yang kamu harapkan.

## Soal 9: Fungsi yang mudah diuji

Mana dari dua fungsi ini yang lebih mudah diuji, dan kenapa?

```javascript
let tarif = 0.11;
function pajakA(subtotal) {
  return subtotal * tarif;
}

function pajakB(subtotal, tarif) {
  return subtotal * tarif;
}
```
