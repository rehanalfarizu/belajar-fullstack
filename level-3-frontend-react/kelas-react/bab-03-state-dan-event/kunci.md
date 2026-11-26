# Kunci Bab 3. State dan Event

[Kembali ke materi](materi.md)

## Pemanasan

1. Mengubah variabel biasa tidak memberi tahu React apa pun, jadi tidak ada render ulang.
2. Walaupun ada render ulang (misalnya karena state lain berubah), `let jumlah = 0` dijalankan lagi dan
   nilainya kembali 0. State disimpan React **di luar** fungsi komponen, jadi selamat dari render ulang.

## Level 1

```jsx
const [stok, setStok] = useState(awal);
...
<button onClick={() => setStok((s) => s - 1)} disabled={stok <= 0}>−</button>
```

`disabled` mencegah stok keluar batas tanpa perlu `if` di dalam fungsi klik. Tombol yang disabled juga
memberi tahu pengguna (dan pembaca layar) bahwa aksi itu tidak tersedia.

`useState(awal)` hanya memakai `awal` pada render **pertama**. Kalau induk mengirim `awal` yang berbeda
kemudian, stok tidak ikut berubah. Itu memang sifat nilai awal.

## Level 2

```jsx
const [suka, setSuka] = useState({ aktif: false, jumlah: jumlahAwal });

function alihkan() {
  setSuka((lama) => ({
    aktif: !lama.aktif,
    jumlah: lama.jumlah + (lama.aktif ? -1 : 1),
  }));
}
```

Kenapa sulit: kalau ditulis dengan dua state terpisah dan nilai potret (`setAktif(!aktif); setJumlah(jumlah
+ 1)`), tiga panggilan berturut-turut semuanya membaca potret yang sama, jadi hasilnya "suka, 13", bukan
hasil tiga kali tekan. Dengan bentuk fungsi, setiap panggilan membaca hasil panggilan sebelumnya. Menyatukan
`aktif` dan `jumlah` dalam satu objek memastikan keduanya selalu berubah bersama.

`aria-pressed={suka.aktif}`: React mengubah `true`/`false` menjadi teks `"true"`/`"false"`.

## Level 3

Lihat [`kunci-kode/03-daftar-pinjam.jsx`](kunci-kode/03-daftar-pinjam.jsx).

- `penuh` dihitung dari state (`dipilih.length >= MAKS`), tidak disimpan sebagai state sendiri. Nilai yang
  bisa dihitung dari state lain **jangan** dijadikan state. Kalau dijadikan state, keduanya bisa tidak
  sinkron.
- `pinjam` tetap memeriksa aturan walau tombolnya sudah disabled: pertahanan berlapis, seperti validasi di
  backend.
