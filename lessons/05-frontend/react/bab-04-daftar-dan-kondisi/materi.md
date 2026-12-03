# Bab 4. Daftar dan Kondisi

> Prasyarat: [Bab 3](../bab-03-state-dan-event/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Hampir semua halaman menampilkan daftar dari data: katalog, riwayat pinjam, hasil pencarian. Data 12 buku di
[`contoh/buku.js`](contoh/buku.js) sama dengan database Kelas Node.

## 4.1 `map` dan `key`

Kode: `contoh/01-katalog.jsx`

```jsx
import { useState } from "react";
import { BUKU } from "./buku.js";

export default function Katalog() {
  const [cari, setCari] = useState("");
  const kata = cari.trim().toLowerCase();
  const cocok = BUKU.filter((b) => b.judul.toLowerCase().includes(kata));   // dihitung, bukan state

  return (
    <div>
      <label htmlFor="cari">Cari judul</label>
      <input id="cari" value={cari} onChange={(e) => setCari(e.target.value)} />
      <p>
        {cocok.length} dari {BUKU.length} buku
      </p>
      {cocok.length === 0 ? (
        <p>Tidak ada buku yang cocok.</p>
      ) : (
        <ul>
          {cocok.map((b) => (
            <li key={b.id}>
              {b.judul} {b.stok === 0 && <strong>(habis)</strong>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

### Hasilnya

```
— Setelah mengetik "an" —
Cari judul [an]
5 dari 12 buku
• Laskar Pelangi
• Sang Pemimpi (habis)
• Bumi Manusia
• Anak Semua Bangsa
• Clean Code

— Setelah isinya diganti "xyz" —
Cari judul [xyz]
0 dari 12 buku
Tidak ada buku yang cocok.
```

| Kode | Arti |
|---|---|
| `cocok.map((b) => <li key={b.id}>...)` | Ubah setiap data menjadi elemen. Array elemen bisa langsung ditaruh di JSX. |
| `key={b.id}` | Tanda pengenal **unik dan tetap** untuk setiap elemen daftar |
| `value={cari}` + `onChange` | Input terkendali (bab 5): isinya selalu sama dengan state |
| `const cocok = BUKU.filter(...)` | Dihitung setiap render dari state `cari`. Tidak perlu state kedua. |

**Kenapa `key`:** saat daftar berubah (ada yang dihapus, disisipkan, atau diurutkan), React memakai `key`
untuk tahu elemen mana yang tetap sama. Tanpa `key` yang benar, isi input atau state di dalam suatu baris
bisa berpindah ke baris lain.

| `key` dari | Boleh? |
|---|---|
| `id` dari database | Ya, pilihan terbaik |
| Nilai unik lain (judul unik, NIM) | Ya |
| Indeks array (`map((b, i) => <li key={i}>)`) | Hanya kalau daftar tidak pernah diubah urutannya, disaring, atau dihapus sebagian |
| `Math.random()` | Tidak pernah: setiap render dianggap elemen baru |

## 4.2 Empat cara menampilkan dengan syarat

```jsx
// 1. Ternary: pilih salah satu
{kosong ? <p>Tidak ada data.</p> : <Tabel />}

// 2. &&: tampilkan atau tidak sama sekali
{habis && <strong>(habis)</strong>}

// 3. Hitung di atas return
const pesan = stok === 0 ? "Habis" : stok < 3 ? "Hampir habis" : "Tersedia";

// 4. Return lebih awal
if (!buku) return <p>Buku tidak ditemukan.</p>;
return <article>...</article>;
```

React tidak merender `null`, `undefined`, `true`, dan `false`. **Tapi angka 0 dirender.**

Kode: `contoh/02-jebakan-nol.jsx`

```jsx
export default function JebakanNol() {
  const pesan = [];   // misalnya belum ada pesan baru
  return (
    <div>
      <p>Salah: {pesan.length && <span>{pesan.length} pesan baru</span>}</p>
      <p>Benar: {pesan.length > 0 && <span>{pesan.length} pesan baru</span>}</p>
    </div>
  );
}
```

### Hasilnya

```
Salah: 0
Benar:
```

`0 && ...` menghasilkan `0`, dan `0` tampil di layar. Di kiri `&&`, selalu pakai nilai boolean:
`pesan.length > 0`.

## 4.3 Hitung, jangan simpan

Hasil saring, jumlah, total, dan urutan **dihitung dari state** setiap render. Jangan disimpan sebagai
state kedua:

```jsx
// SALAH: dua state yang harus selalu disinkronkan
const [cari, setCari] = useState("");
const [cocok, setCocok] = useState(BUKU);

// BENAR: satu state, sisanya dihitung
const [cari, setCari] = useState("");
const cocok = BUKU.filter(...);
```

Menyaring 12, bahkan 1.000 buku, sangat cepat. Bab 11 membahas kapan perhitungan perlu di-*cache*.

## Kesalahan umum

- Lupa `key`: Console memberi peringatan "Each child in a list should have a unique key prop".
- `key` di elemen yang salah: harus di elemen terluar yang dikembalikan `map`, bukan di dalamnya.
- `0 &&` menampilkan angka 0.
- Menyimpan hasil saring sebagai state.
- `map` dengan kurung kurawal tanpa `return`: `map((b) => { <li>...</li> })` menghasilkan `undefined`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-04-daftar-dan-kondisi/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Rusak key

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Ketik ulang `contoh/01-katalog.jsx`. Ganti `key={b.id}` dengan `key={b.stok}` dan buka Console: apa peringatannya? Kenapa stok bukan pengenal yang baik? Tulis di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa menjelaskan syarat `key` yang baik.

### Level 1: Tabel katalog

File: [`latihan/01-tabel.jsx`](latihan/01-tabel.jsx), [`latihan/01-tabel.test.jsx`](latihan/01-tabel.test.jsx), [`latihan/buku.js`](latihan/buku.js)

Tampilkan semua buku dari `buku.js` dalam `<table>` dengan `<caption>Katalog</caption>` dan kolom Judul, Penulis, Tahun, Stok. Kolom Stok berisi angka, atau teks `Habis` kalau 0. Baris berurutan sesuai judul A–Z (jangan mengubah array asli).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Saring dengan tiga kendali

File: [`latihan/02-saring.jsx`](latihan/02-saring.jsx), [`latihan/02-saring.test.jsx`](latihan/02-saring.test.jsx), [`latihan/buku.js`](latihan/buku.js)

Buat input `Cari` (judul **atau** penulis, tanpa beda huruf besar), select `Kategori` (opsi `Semua`, `fiksi`, `nonfiksi`, `teknologi`; value opsi Semua adalah `""`), dan checkbox `Hanya yang tersedia`. Ketiganya bekerja bersamaan. Tampilkan `Menampilkan 5 dari 12 buku` dan daftar judul (`<ul>`). Kalau kosong: `Tidak ada buku yang cocok` dan tidak ada `<ul>`. Hanya tiga nilai kendali yang boleh menjadi state.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Dikelompokkan dan diurutkan

File: [`latihan/03-kelompok.jsx`](latihan/03-kelompok.jsx), [`latihan/03-kelompok.test.jsx`](latihan/03-kelompok.test.jsx), [`latihan/buku.js`](latihan/buku.js)

Kelompokkan buku per kategori: setiap kelompok adalah `<section>` dengan heading `fiksi (6)` dan `<ul>` judulnya. Urutan kelompok A–Z. Tambahkan select `Urutkan` dengan opsi `Judul A–Z` (value `judul`) dan `Terbaru` (value `tahun`; tahun terbesar dulu, kalau sama urut judul) yang berlaku di dalam setiap kelompok. Di bawah judul setiap buku stok 0 tampil `(habis)`, tapi buku dengan stok **1** tampil `(sisa 1)`. Hati-hati jebakan angka 0.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `array.map(...)` dengan `key` unik dan tetap, sebaiknya `id`.
- Ternary, `&&` dengan boolean, hitung di atas `return`, atau `return` lebih awal.
- Data turunan dihitung setiap render, bukan disimpan.

Berikutnya: [Bab 5. Form terkendali](../bab-05-form-terkendali/materi.md)
