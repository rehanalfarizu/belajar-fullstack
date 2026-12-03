# Kunci Bab 4. Perulangan

[Kembali ke materi](materi.md)

## Level 1

```js
function jumlahSampai(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}
```

Kalau `n` = 0, syarat `1 <= 0` langsung `false`, perulangan tidak jalan sama sekali, dan `total` tetap 0.
Kasus tepi tertangani tanpa `if` tambahan. (`total += i` sama dengan `total = total + i`.)

## Level 2

```js
function jadwalAngsuran(utang, angsuran) {
  const hasil = [];
  let sisa = utang;
  while (sisa > 0) {
    sisa = sisa - angsuran;
    if (sisa < 0) {
      sisa = 0;
    }
    hasil.push(sisa);
  }
  return hasil;
}
```

Perhatikan: kalau `angsuran` bernilai 0, perulangan tidak pernah berhenti. Kode sungguhan harus menolak
masukan seperti itu di awal fungsi (bab 14).

## Level 3

```js
function apakahPrima(n) {
  if (n < 2) {
    return false;
  }
  for (let pembagi = 2; pembagi <= Math.sqrt(n); pembagi++) {
    if (n % pembagi === 0) {
      return false;
    }
  }
  return true;
}

function primaSampai(n) {
  const hasil = [];
  for (let i = 2; i <= n; i++) {
    if (apakahPrima(i)) {
      hasil.push(i);
    }
  }
  return hasil;
}
```

Kenapa cukup sampai akar n: kalau n = a × b dan a lebih besar dari akar n, maka b pasti lebih kecil dari
akar n, sehingga b sudah ditemukan lebih dulu. Untuk 97, cukup memeriksa 2 sampai 9, bukan 2 sampai 96.
Ini contoh pertama memikirkan **efisiensi**: hasilnya sama, kerjanya jauh lebih sedikit.
