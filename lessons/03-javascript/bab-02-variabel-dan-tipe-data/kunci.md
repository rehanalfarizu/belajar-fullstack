# Kunci Bab 2. Variabel dan Tipe Data

[Kembali ke materi](materi.md)

## Level 1

```js
const judul = "Negeri 5 Menara";
const penulis = "Ahmad Fuadi";
const tahun = 2009;
const tersedia = true;
const kalimat = `${judul} karya ${penulis} (${tahun})`;
```

`tahun` ditulis tanpa tanda kutip supaya bertipe number.

## Level 2

```js
const total = Number(isianHarga) * Number(isianJumlah);
const pesan = `Total: Rp${total}`;
```

Sebenarnya `"15000" * "3"` juga menghasilkan 45000, karena `*` memaksa keduanya menjadi angka. Tapi kalau
nanti diganti `+`, hasilnya `"150003"`. Selalu ubah dengan `Number()` secara sengaja.

## Level 3

| | Hasil | Kenapa |
|---|---|---|
| A | `"345"` | dibaca dari kiri: `"3" + 4` = `"34"` (string), lalu `+ 5` = `"345"` |
| B | `"75"` | `3 + 4` = `7` dulu (angka), lalu `7 + "5"` = `"75"` |
| C | `20` | `*` mengubah kedua string menjadi angka |
| D | `NaN` | `Number` menolak teks yang tidak seluruhnya angka. (`parseInt("12px")` menghasilkan 12, tapi berbahaya kalau tidak sengaja.) |
| E | `"string"` | template string selalu menghasilkan string |
| F | `true` | string berisi spasi tidak kosong |

Untuk D: `JSON.stringify(NaN)` menghasilkan `null`, karena itu uji D membandingkan dengan `String()`.
