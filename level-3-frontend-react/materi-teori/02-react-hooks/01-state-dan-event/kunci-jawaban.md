# Kunci Jawaban: State dan Event

Perilaku state di sini sudah dicek dengan React 19 dan klik sungguhan di browser.

---

## Soal 1

1. Mengubah variabel biasa tidak memberi tahu React untuk menggambar ulang.
2. Kalaupun digambar ulang, fungsi komponen berjalan dari awal dan `let suka = 0` kembali ke 0.

```jsx
function Suka() {
  const [suka, setSuka] = useState(0);
  return <button onClick={() => setSuka((s) => s + 1)}>❤ {suka}</button>;
}
```

## Soal 2

- **A → 15.** Kedua baris memakai foto `jumlah` = 10, jadi keduanya menyimpan 15.
- **B → 20.** Versi fungsi berjalan berurutan: 10 + 5 = 15, lalu 15 + 5 = 20.
- **C → 30.** Baris pertama mengantrekan "jadikan 15", lalu fungsi kedua menerima 15 dan
  menghasilkan 30.

## Soal 3

`"Andi"`. `setNama` tidak mengubah variabel `nama` yang sedang dipegang fungsi ini; `nama` adalah
foto dari render saat ini. `"Budi"` baru terlihat di render berikutnya.

## Soal 4

```jsx
// a
setTugas([...tugas, { id: 2, judul: "B", selesai: false }]);

// b
setTugas(tugas.filter((t) => t.id !== 1));

// c
setTugas(tugas.map((t) => (t.id === 2 ? { ...t, selesai: true } : t)));
```

d. `push` mengubah array yang sama. Saat `setTugas(tugas)` dipanggil, React membandingkan alamat
   array lama dan baru, menemukan keduanya sama, lalu menganggap tidak ada perubahan. Tampilan
   tidak digambar ulang, padahal isinya sudah berubah diam-diam.

## Soal 5

`profil` menjadi `{ kota: "Solo" }`. `nama` dan `umur` hilang, karena `setProfil` mengganti
seluruh object.

```jsx
setProfil({ ...profil, kota: "Solo" });
// atau: setProfil((p) => ({ ...p, kota: "Solo" }));
```

## Soal 6

`onClick={setTerbuka(true)}` **memanggil** `setTerbuka(true)` saat render, bukan saat diklik.
Memanggil set state memicu render ulang, yang memanggil `setTerbuka` lagi, dan seterusnya tanpa
akhir. React menghentikannya dengan error.

```jsx
<button onClick={() => setTerbuka(true)}>Buka</button>
```

## Soal 7

Di **`App`**, karena `Header` dan `KartuProduk` sama-sama membutuhkannya, dan `App` adalah induk
terendah yang mencakup keduanya.

`App` membuat fungsi `tambahKeKeranjang(produk)` yang memanggil `setKeranjang`, lalu mengirim
fungsi itu sebagai props ke `HalamanProduk`, yang meneruskannya ke `KartuProduk`. Tombol di
`KartuProduk` memanggil `onTambah(produk)`. Data turun lewat props, perubahan naik lewat fungsi.

(Kalau jalurnya terlalu panjang, topik Context membahas cara menghindari props berantai.)

## Soal 8

Dua state yang harus selalu sinkron pasti suatu saat tidak sinkron: ada satu tempat yang lupa
memanggil `setTotal`, misalnya saat menghapus item. Total adalah data **turunan**; hitung saja
dari `items` setiap render:

```jsx
const total = items.reduce((t, i) => t + i.harga * i.jumlah, 0);
```

## Soal 9

React mengenali setiap state dari **urutan** pemanggilan hook. Kalau `useState` hanya dipanggil
saat `isLogin` bernilai `true`, urutan hook berubah di antara render (kadang ada, kadang tidak),
dan React bisa memasangkan state ke hook yang salah. Hook harus selalu dipanggil di tingkat atas
dengan urutan yang sama. Pindahkan `useState` ke luar `if`.
