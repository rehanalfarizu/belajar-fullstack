# Soal Teori: State dan Event

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Kenapa tidak berubah?

```jsx
function Suka() {
  let suka = 0;
  return <button onClick={() => suka++}>❤ {suka}</button>;
}
```

Tombol diklik lima kali, angkanya tetap 0. Jelaskan dua alasannya, lalu perbaiki.

## Soal 2: Foto state

`jumlah` sedang bernilai 10. Apa nilai `jumlah` yang tampil setelah setiap tombol diklik
**sekali** (masing-masing dimulai dari 10)?

```jsx
<button onClick={() => { setJumlah(jumlah + 5); setJumlah(jumlah + 5); }}>A</button>
<button onClick={() => { setJumlah((j) => j + 5); setJumlah((j) => j + 5); }}>B</button>
<button onClick={() => { setJumlah(jumlah + 5); setJumlah((j) => j * 2); }}>C</button>
```

## Soal 3: `console.log` setelah set

```jsx
function handleKlik() {
  setNama("Budi");
  console.log(nama);
}
```

`nama` sebelumnya `"Andi"`. Apa yang tampil di console? Kenapa?

## Soal 4: Array di state

```jsx
const [tugas, setTugas] = useState([{ id: 1, judul: "A", selesai: false }]);
```

Tulis kode untuk:

a. Menambah tugas `{ id: 2, judul: "B", selesai: false }`
b. Menghapus tugas dengan id 1
c. Menandai tugas id 2 selesai
d. Kenapa `tugas.push(baru); setTugas(tugas);` tidak membuat tampilan berubah?

## Soal 5: Object di state

```jsx
const [profil, setProfil] = useState({ nama: "Rina", kota: "Jogja", umur: 21 });
setProfil({ kota: "Solo" });
```

Apa isi `profil` setelahnya? Perbaiki supaya hanya `kota` yang berubah.

## Soal 6: Error render berulang

```jsx
function Modal() {
  const [terbuka, setTerbuka] = useState(false);
  return <button onClick={setTerbuka(true)}>Buka</button>;
}
```

Halaman langsung error `Too many re-renders`. Kenapa? Perbaiki.

## Soal 7: Di mana state disimpan?

```text
App
├── Header        (menampilkan jumlah item di keranjang)
└── HalamanProduk
    └── KartuProduk (tombol "Tambah ke keranjang")
```

Di komponen mana state keranjang sebaiknya disimpan? Bagaimana `KartuProduk` bisa menambah item?

## Soal 8: Data turunan

```jsx
const [items, setItems] = useState([]);
const [total, setTotal] = useState(0);
```

Seorang teman selalu memanggil `setTotal(...)` setiap kali memanggil `setItems(...)`. Kenapa ini
rawan bug, dan apa cara yang lebih baik?

## Soal 9: Aturan hook

```jsx
function Profil({ isLogin }) {
  if (isLogin) {
    const [nama, setNama] = useState("");
  }
  // ...
}
```

Kenapa ini melanggar aturan hook?
