# Kunci Bab 5. Form Terkendali dan Validasi

[Kembali ke materi](materi.md)

## Pemanasan

- Tanpa `onChange`: input tidak bisa diketik, karena setiap render React mengembalikan isinya ke `value`
  yang tidak pernah berubah. Console: "You provided a `value` prop to a form field without an `onChange`
  handler".
- Nilai awal `undefined`: React menganggap input itu tidak terkendali, lalu saat mulai diketik menjadi
  terkendali. Console: "A component is changing an uncontrolled input to be controlled".

## Level 1

```jsx
const sah = email.includes("@") && email.includes(".") && setuju;
```

`sah` dihitung, bukan state (bab 4.3). Tombol yang disabled tetap perlu dicek lagi di `kirim`, karena Enter
di dalam input bisa mengirim form.

## Level 2

Lihat [`kunci-kode/02-daftar-anggota.jsx`](kunci-kode/02-daftar-anggota.jsx).

- Fokus ke input salah pertama memakai `useRef` pada form dan `form.elements[nama]`. `useRef` menyimpan
  referensi ke elemen DOM yang dirender React. Dipakai seperlunya, untuk hal yang memang harus menyentuh
  DOM: fokus, scroll, ukuran.
- `atribut(f)` mengembalikan objek props yang sama untuk ketiga field, lalu disebar dengan `{...atribut("nama")}`.
- `aria-describedby` hanya diisi kalau ada pesan. Menunjuk ke id yang tidak ada membuat pembaca layar
  bingung.

## Level 3

Lihat [`kunci-kode/03-ubah-buku.jsx`](kunci-kode/03-ubah-buku.jsx).

- Data form disimpan sebagai teks (`stok: "2"`) karena begitulah input bekerja, lalu diubah ke tipe aslinya
  sekali saat simpan. Mengubah setiap ketikan ke angka membuat input aneh: mengetik "-" langsung menjadi
  `NaN`.
- `useState(() => keForm(awal))`: fungsi nilai awal hanya dijalankan pada render pertama.
- "Berubah" dihitung dengan membandingkan setiap field dengan `awal`. Setelah Batal, semuanya sama lagi,
  jadi Simpan kembali nonaktif tanpa state tambahan.
