# Kunci Bab 7. React Router

[Kembali ke materi](materi.md)

## Pemanasan

Dengan `<a href>`, tab Network memperlihatkan dokumen HTML dan semua file JavaScript diminta ulang:
halaman dimuat ulang total, dan state apa pun (misalnya isi form) hilang. Dengan `<Link>`, tidak ada
permintaan baru. React hanya mengganti komponen.

## Level 1

Lihat [`kunci-kode/01-navigasi.jsx`](kunci-kode/01-navigasi.jsx). `NavLink to="/"` cocok dengan semua alamat
yang diawali `/`, jadi selalu aktif. `end` membuatnya hanya aktif kalau alamatnya **persis** `/`.

## Level 2

Lihat [`kunci-kode/02-detail.jsx`](kunci-kode/02-detail.jsx). `Number("abc")` menghasilkan `NaN`, dan
`b.id === NaN` tidak pernah benar, jadi id yang bukan angka otomatis menjadi "tidak ditemukan" tanpa
pemeriksaan tambahan. `document.title` adalah efek samping, jadi di `useEffect` (bab 6).

## Level 3

Lihat [`kunci-kode/03-filter-url.jsx`](kunci-kode/03-filter-url.jsx).

```jsx
setParams((lama) => {
  const baru = new URLSearchParams(lama);
  if (nilai) baru.set(nama, nilai);
  else baru.delete(nama);
  return baru;
});
```

Bentuk fungsi menjaga parameter lain tetap ada (mengubah `cari` tidak menghapus `kategori`). Setiap
`setParams` menambah satu entri riwayat, sehingga Back bekerja. Kalau tidak ingin setiap ketikan masuk
riwayat, berikan `{ replace: true }` sebagai argumen kedua.

Tidak ada `useState` sama sekali: alamat adalah satu-satunya sumber kebenaran untuk filter.
