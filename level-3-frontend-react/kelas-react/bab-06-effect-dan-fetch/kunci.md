# Kunci Bab 6. useEffect dan Mengambil Data

[Kembali ke materi](materi.md)

## Pemanasan

Dengan `[jumlah]`: dua kali saat dibuka (StrictMode memasang, membongkar, memasang ulang), lalu sekali
setiap klik. Tanpa array: setelah setiap render, termasuk render yang tidak mengubah `jumlah`.

## Level 1

```jsx
useEffect(() => {
  if (habis) return;
  const id = setInterval(() => setSisa((s) => s - 1), 1000);
  return () => clearInterval(id);
}, [habis]);
```

Efek bergantung pada `habis` (boolean), bukan `sisa`. Kalau bergantung pada `sisa`, interval dibongkar dan
dipasang ulang setiap detik. Bentuk fungsi `setSisa((s) => s - 1)` membuat efek tidak perlu membaca
`sisa`. Begitu `habis` menjadi `true`, pembersih menghentikan interval, dan efek baru langsung berhenti
di `if`.

## Level 2

Lihat [`kunci-kode/02-detail.jsx`](kunci-kode/02-detail.jsx). Tiga state yang selalu berubah bersama
(`memuat`, `error`, `buku`) digabung menjadi satu objek, sehingga tidak mungkin ada keadaan mustahil seperti
"memuat dan error sekaligus". Bab 8 menunjukkan cara yang lebih rapi: `useReducer`.

`ambil` ada di dependensi karena dipakai di dalam efek. Kalau induk membuat fungsi `ambil` baru setiap render,
efek akan berjalan terus. Bab 11 membahas `useCallback` untuk itu.

## Level 3

Lihat [`kunci-kode/03-pencarian.jsx`](kunci-kode/03-pencarian.jsx). Satu efek menangani debounce **dan**
pembatalan: pembersih membatalkan timer yang belum jalan (`clearTimeout`) dan permintaan yang sedang jalan
(`abort`). Setiap ketikan membersihkan efek sebelumnya, jadi hanya ketikan terakhir yang bertahan 300 ms.

Bab 9 memindahkan pola ini ke custom hook `useDebounce`, supaya bisa dipakai di mana saja.
