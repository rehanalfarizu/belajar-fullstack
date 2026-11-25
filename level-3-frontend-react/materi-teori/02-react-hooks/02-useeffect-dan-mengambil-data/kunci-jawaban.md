# Kunci Jawaban: useEffect dan Mengambil Data

Perilaku efek, empat keadaan, race condition, dan StrictMode sudah dicek dengan React 19 dan
server API lokal.

---

## Soal 1

Perlu efek: **a**, **c**, **e** (menyinkronkan dengan sistem di luar React: judul dokumen,
server, `window`).

Tidak perlu:

- b: hitung langsung saat render.
- d: kerjakan di event handler `onSubmit`/`onClick`.

## Soal 2

- Tampil pertama: **A, B, C**.
- `halaman` berubah (render ulang): **C** saja.
- `kategori` berubah: **B, C**.

## Soal 3

Request `/api/produk` dikirim **terus-menerus**. Tanpa array dependensi, efek jalan setelah setiap
render. `setData(d)` membuat array baru → render ulang → efek jalan lagi → fetch lagi → ...

```jsx
useEffect(() => {
  fetch("/api/produk")
    .then((r) => r.json())
    .then((d) => setData(d));
}, []);
```

(Versi lengkap sebaiknya juga mengecek `res.ok`, menangani error, dan memakai cleanup.)

## Soal 4

Fungsi `async` selalu mengembalikan Promise, padahal React mengharapkan efek mengembalikan
fungsi cleanup atau tidak mengembalikan apa pun.

```jsx
useEffect(() => {
  async function ambil() {
    const res = await fetch("/api/produk");
    if (!res.ok) throw new Error(`Status ${res.status}`);
    setProduk(await res.json());
  }
  ambil().catch((e) => setError(e.message));
}, []);
```

## Soal 5

1. **Memuat**: indikator seperti "Memuat..." atau kerangka (*skeleton*).
2. **Error**: pesan yang bisa dipahami, sebaiknya dengan tombol "Coba lagi".
3. **Kosong**: penjelasan bahwa datanya memang belum ada ("Belum ada produk"), kadang dengan
   ajakan tindakan ("Tambah produk pertama").
4. **Berhasil**: datanya.

## Soal 6

`fetch` tidak gagal untuk 404, jadi `data` berisi `{ pesan: "Produk tidak ditemukan" }`.
`produk.nama` bernilai `undefined`, sehingga yang tampil kosong, tanpa penjelasan apa pun.

```jsx
const res = await fetch(`/api/produk/${id}`);
if (res.status === 404) {
  setError("Produk tidak ditemukan");
  return;
}
if (!res.ok) throw new Error(`Gagal memuat (status ${res.status})`);
setProduk(await res.json());
```

## Soal 7

a. Hasil untuk **"k"**. Jawaban "ko" datang lebih dulu dan tampil, lalu 1,5 detik kemudian
   jawaban "k" datang dan menimpanya. Kotak pencarian berisi "ko", tapi hasilnya untuk "k".

b. Saat kata kunci berubah dari "k" ke "ko", React menjalankan cleanup efek untuk "k" sebelum
   menjalankan efek untuk "ko". Cleanup itu mengubah `dibatalkan` milik efek "k" menjadi `true`.
   Saat jawaban "k" akhirnya datang, efek "k" melihat `dibatalkan === true` dan tidak memanggil
   set state. Setiap efek punya variabel `dibatalkan` sendiri berkat closure.

## Soal 8

Setiap kali komponen muncul, pendengar baru dipasang, tapi tidak pernah dilepas. Setelah
beberapa kali, ada banyak pendengar yang berjalan bersamaan dan memanggil set state untuk komponen
yang sudah hilang.

```jsx
useEffect(() => {
  window.addEventListener("resize", catatUkuran);
  return () => window.removeEventListener("resize", catatUkuran);
}, []);
```

## Soal 9

Aplikasi dibungkus `<StrictMode>`. Dalam mode pengembangan, React sengaja menjalankan efek,
cleanup, lalu efek lagi, untuk memastikan efek bisa dijalankan ulang dengan aman. Di build
production, efek dengan `[]` hanya jalan sekali.

Yang sebaiknya dilakukan: biarkan `StrictMode`, dan pastikan efeknya punya cleanup yang benar
(misalnya flag `dibatalkan` atau `AbortController`), sehingga request kedua tidak menimbulkan
masalah.
