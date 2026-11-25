# Kunci Jawaban: Callback dan Higher-Order Function

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

Output: `function string`.

`a` berisi fungsinya sendiri. `b` berisi **hasil** menjalankan fungsi, yaitu teks `"Halo"`.

## Soal 2

a.

```text
[ 2, 3, 4 ]
[ 'A', 'B' ]
```

b. **`map`**. `terapkan` adalah versi buatan sendiri dari `map`.

## Soal 3

- `f1`, `f3`, `f4` → **10**.
- `f2` → **`undefined`**. Dengan kurung kurawal, hasil `n * 2` dihitung lalu dibuang, karena
  tidak ada `return`.

## Soal 4

Output: `undefined`. Kurung kurawal dianggap blok kode, bukan object. Di dalamnya, `nama:`
dibaca sebagai *label* (fitur lama JavaScript yang jarang dipakai), dan tidak ada `return`.

```javascript
const buatUser = (nama) => ({ nama: nama });
// atau lebih singkat: (nama) => ({ nama })
```

## Soal 5

Output: `14 70 12`.

`buatPengali(3)(4)` dibaca: panggil `buatPengali(3)`, hasilnya sebuah fungsi, lalu fungsi
itu langsung dipanggil dengan `4`.

## Soal 6

Output: `A1 A2 A1 A3`.

Setiap pemanggilan `buatAntrean()` membuat variabel `nomor` baru. `loketA` dan `loketB`
masing-masing mengingat `nomor`-nya sendiri (closure), jadi tidak saling memengaruhi.

## Soal 7

```text
1
3
2
```

Callback `setTimeout` baru dijalankan setelah semua kode biasa selesai, walaupun waktunya
0 ms. JavaScript menjalankan kode biasa sampai habis dulu, baru memeriksa antrean callback.

## Soal 8

`hapusProduk(produk.id)` **langsung dijalankan** saat React membuat tampilan, dan **hasilnya**
(bukan fungsinya) yang dipasang ke `onClick`. Karena dijalankan untuk setiap produk, semua
terhapus.

```jsx
<button onClick={() => hapusProduk(produk.id)}>Hapus</button>
```

Sekarang yang dikirim ke `onClick` adalah fungsi baru, dan `hapusProduk` baru dijalankan saat
tombol diklik.

## Soal 9

```javascript
function cariPertama(daftar, syarat) {
  for (const isi of daftar) {
    if (syarat(isi)) {
      return isi;
    }
  }
  return undefined;
}

cariPertama([3, 8, 12], (n) => n > 5); // 8
cariPertama([3, 4], (n) => n > 5);     // undefined
```

`return` di dalam perulangan langsung menghentikan fungsi begitu ketemu, persis seperti
`find`. Baris `return undefined` boleh dihilangkan, karena fungsi tanpa `return` memang
mengembalikan `undefined`. Menuliskannya membuat maksudnya lebih jelas.
