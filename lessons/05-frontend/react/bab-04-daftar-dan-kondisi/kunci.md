# Kunci Bab 4. Daftar dan Kondisi

[Kembali ke materi](materi.md)

## Pemanasan

Peringatan: `Encountered two children with the same key`. Banyak buku punya stok yang sama, jadi bukan
pengenal unik. Stok juga **berubah**, padahal `key` harus tetap untuk data yang sama.

## Level 1

```jsx
const urut = BUKU.toSorted((a, b) => a.judul.localeCompare(b.judul));
...
<td>{b.stok === 0 ? "Habis" : b.stok}</td>
```

`toSorted` membuat array baru. `BUKU.sort(...)` akan mengubah data bersama yang mungkin dipakai komponen
lain. `<caption>` memberi nama tabel untuk pembaca layar (Kelas HTML bab 9).

## Level 2

Lihat [`kunci-kode/02-saring.jsx`](kunci-kode/02-saring.jsx). Hanya `cari`, `kategori`, dan `tersedia` yang
menjadi state. `cocok` dihitung dari ketiganya. Checkbox memakai `checked` dan `e.target.checked`, bukan
`value`.

`(!kategori || b.kategori === kategori)` dibaca: "kalau tidak ada kategori yang dipilih, lolos; kalau ada,
harus sama". Pola yang sama untuk `tersedia`.

## Level 3

Lihat [`kunci-kode/03-kelompok.jsx`](kunci-kode/03-kelompok.jsx).

- `Object.groupBy(array, fungsi)` mengelompokkan menjadi objek `{ fiksi: [...], nonfiksi: [...] }`. Kalau
  browser lama belum mendukungnya, `reduce` (Kelas JavaScript bab 6) bisa melakukan hal yang sama.
- `b.tahun - a.tahun || a.judul.localeCompare(b.judul)`: kalau selisih tahun 0 (sama), `||` beralih ke
  pembanding kedua.
- Jebakan: `{b.stok === 1 && " (sisa 1)"}{b.stok === 0 && " (habis)"}` aman karena kedua sisi kiri boolean.
  Yang berbahaya adalah `{b.stok && ...}`, karena stok 0 menampilkan "0". Fungsi `keterangan` menghindarinya
  sama sekali.
