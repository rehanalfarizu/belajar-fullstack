# Soal Teori: useEffect dan Mengambil Data

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Efek atau bukan?

Mana yang perlu `useEffect`?

a. Mengubah judul tab browser sesuai jumlah notifikasi
b. Menghitung total harga dari daftar item di state
c. Mengambil daftar produk dari API saat halaman dibuka
d. Mengirim data form ke API saat tombol Simpan diklik
e. Memasang pendengar `resize` pada `window`

## Soal 2: Kapan dijalankan?

```jsx
useEffect(() => console.log("A"), []);
useEffect(() => console.log("B"), [kategori]);
useEffect(() => console.log("C"));
```

Komponen tampil pertama kali, lalu state `halaman` berubah, lalu props `kategori` berubah.
Huruf apa saja yang tercetak di setiap tahap? (Anggap tanpa StrictMode.)

## Soal 3: Render tanpa akhir

```jsx
const [data, setData] = useState([]);
useEffect(() => {
  fetch("/api/produk")
    .then((r) => r.json())
    .then((d) => setData(d));
});
```

Apa yang terjadi di tab Network? Kenapa? Perbaiki.

## Soal 4: Efek async

```jsx
useEffect(async () => {
  const res = await fetch("/api/produk");
  setProduk(await res.json());
}, []);
```

Kenapa React memperingatkan kode ini? Tulis versi yang benar.

## Soal 5: Empat keadaan

Sebutkan empat keadaan yang harus ditangani halaman yang mengambil data, dan apa yang
ditampilkan di setiap keadaan.

## Soal 6: Status 404

```jsx
const res = await fetch(`/api/produk/${id}`);
const data = await res.json();
setProduk(data);
```

API menjawab 404 dengan `{ "pesan": "Produk tidak ditemukan" }`. Apa yang tampil di halaman
kalau komponen menampilkan `produk.nama`? Perbaiki.

## Soal 7: Race condition

Halaman pencarian mengambil data setiap kali kata kunci berubah. Pengguna mengetik "k", lalu
"ko". Jawaban untuk "k" datang 2 detik, jawaban untuk "ko" datang 0,5 detik.

a. Tanpa cleanup, hasil apa yang tampil terakhir?
b. Jelaskan bagaimana flag `dibatalkan` di cleanup mencegahnya.

## Soal 8: Cleanup

```jsx
useEffect(() => {
  window.addEventListener("resize", catatUkuran);
}, []);
```

Apa masalahnya kalau komponen ini muncul dan hilang berkali-kali (misalnya di dalam tab)?
Perbaiki.

## Soal 9: StrictMode

Temanmu panik karena di tab Network ada dua request `GET /api/produk` saat halaman dibuka,
padahal efeknya memakai `[]`. Jelaskan penyebabnya dan apa yang sebaiknya dilakukan.
