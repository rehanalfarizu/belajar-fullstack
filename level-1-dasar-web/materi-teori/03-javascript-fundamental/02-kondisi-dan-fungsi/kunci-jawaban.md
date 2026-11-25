# Kunci Jawaban: Kondisi dan Fungsi

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

a. `false` (12 < 12 salah)
b. `true`
c. `false` (12 genap, jadi `n % 2 === 0` benar, lalu dibalik)
d. `false` (tipe berbeda)
e. `true` (`==` mengubah `"12"` menjadi angka dulu)

## Soal 2

Yang masuk: **b** (`"0"`), **d** (`" "`), dan **e** (`[]`).

`0`, `""`, dan `null` termasuk enam nilai falsy. Teks berisi apa pun (termasuk `"0"` dan
spasi) dan array kosong dianggap benar.

## Soal 3

a. `"anak"`. Syarat pertama `umur >= 0` sudah benar untuk 25, jadi pengecekan berhenti.

b.

```javascript
function kategoriUmur(umur) {
  if (umur < 0) return "tidak valid";
  if (umur >= 18) return "dewasa";
  if (umur >= 13) return "remaja";
  return "anak";
}
```

Karena setiap cabang memakai `return`, `else` tidak diperlukan.

## Soal 4

Output: **75**. Eksekusi masuk di `case 2` (poin 50), tidak ada `break`, jadi lanjut ke
`case 3` (poin 75), lalu berhenti di `break`.

Supaya peringkat 2 hanya mendapat 50, tambahkan `break` di setiap `case`.

## Soal 5

```javascript
const ongkir = totalBelanja >= 100000 ? 0 : 15000;
```

Bonus: karena nilainya tidak berubah lagi, sekarang bisa memakai `const`.

## Soal 6

```text
positif
bukan positif
```

"ini dijalankan?" **tidak pernah** muncul. `return` langsung menghentikan fungsi, jadi baris
setelahnya tidak pernah dicapai. VS Code biasanya menampilkan baris seperti ini dengan warna
pudar (*unreachable code*).

## Soal 7

```text
45000    persen memakai nilai bawaan 10
40000
50000    0 dikirim, jadi nilai bawaan TIDAK dipakai
```

Nilai bawaan hanya dipakai kalau argumennya tidak dikirim atau `undefined`. Angka 0 tetap
dipakai.

## Soal 8

Contoh:

```javascript
function ongkir(berat, kota) {
  if (typeof berat !== "number" || Number.isNaN(berat) || berat <= 0) {
    return null;
  }

  const beratDibulatkan = Math.ceil(berat);
  const tarifPerKg = kota === "Jogja" ? 10000 : 18000;
  return beratDibulatkan * tarifPerKg;
}

console.log(ongkir(1.2, "Jogja"));    // 20000  (2 kg × 10.000)
console.log(ongkir(3, "Surabaya"));   // 54000  (3 kg × 18.000)
console.log(ongkir(-1, "Jogja"));     // null
```

Jawabanmu boleh berbeda bentuk. Yang dicek: input tidak valid ditolak di awal, berat
dibulatkan ke atas dengan `Math.ceil`, dan hasilnya dikembalikan dengan `return`.

## Soal 9

**`pajakB`**. Semua yang dibutuhkan masuk lewat parameter, jadi input yang sama selalu
menghasilkan output yang sama. Untuk menguji, cukup `pajakB(100000, 0.11)` dan cek hasilnya
11000.

`pajakA` bergantung pada variabel `tarif` di luar fungsi. Kalau ada kode lain yang mengubah
`tarif`, hasilnya berubah tanpa ada yang mengubah fungsi itu. Bug seperti ini sulit dilacak.
