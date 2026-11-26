# Bab 6. useEffect dan Mengambil Data

> Prasyarat: [Bab 5](../bab-05-form-terkendali/materi.md) dan Kelas JavaScript [bab 13](../../../level-1-dasar-web/kelas-javascript/bab-13-asynchronous-dan-fetch/materi.md).
> Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Fungsi komponen harus **murni**: diberi props dan state yang sama, hasilnya sama, dan tidak mengubah apa
pun di luar dirinya. Tapi aplikasi perlu melakukan hal di luar React: mengambil data dari server, mengubah
judul tab, memasang timer. Itu disebut **efek samping** (*side effect*), dan tempatnya di `useEffect`.

## 6.1 Bentuk `useEffect`

```jsx
useEffect(() => {
  // kerjakan sesuatu setelah render
  return () => {
    // (opsional) bersihkan sebelum efek dijalankan ulang, atau saat komponen hilang
  };
}, [dependensi]);
```

| Array dependensi | Efek dijalankan |
|---|---|
| `[a, b]` | Setelah render pertama, lalu setiap kali `a` atau `b` berubah |
| `[]` | Sekali setelah render pertama |
| tidak ada | Setelah **setiap** render (jarang benar) |

Aturannya: semua nilai dari komponen (props, state, fungsi) yang dipakai di dalam efek **harus** ada di array
dependensi. ESLint dengan plugin `react-hooks` memeriksanya otomatis.

Kode: `contoh/01-judul-tab.jsx`

```jsx
import { useEffect, useState } from "react";

export default function JudulTab() {
  const [jumlah, setJumlah] = useState(0);

  useEffect(() => {
    document.title = jumlah === 0 ? "Perpustakaan" : `(${jumlah}) Perpustakaan`;
  }, [jumlah]);   // jalankan ulang hanya kalau jumlah berubah

  return (
    <div>
      <p>Pesan baru: {jumlah}</p>
      <button onClick={() => setJumlah((n) => n + 1)}>Pesan masuk</button>
      <p>Lihat judul tab browser.</p>
    </div>
  );
}
```

## 6.2 Mengambil data: empat keadaan

Setiap pengambilan data punya empat keadaan, sama seperti Kelas JavaScript bab 13: **memuat**, **error**,
**kosong**, **berhasil**. Contoh ini memakai [`contoh/api-palsu.js`](contoh/api-palsu.js) yang meniru server
dengan jeda 300 ms. Di bab 12, fungsi yang sama diganti `fetch` ke API Kelas Node.

Kode: `contoh/02-katalog-api.jsx`

```jsx
import { useEffect, useState } from "react";
import { ambilBuku } from "./api-palsu.js";

export default function KatalogApi() {
  const [buku, setBuku] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState(null);
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    let aktif = true;                       // untuk mengabaikan hasil kalau komponen sudah hilang
    setMemuat(true);
    setError(null);
    ambilBuku({ gagal: percobaan === 0 })   // percobaan pertama sengaja gagal
      .then((data) => {
        if (aktif) setBuku(data);
      })
      .catch((e) => {
        if (aktif) setError(e.message);
      })
      .finally(() => {
        if (aktif) setMemuat(false);
      });
    return () => {
      aktif = false;                        // fungsi pembersih
    };
  }, [percobaan]);

  if (memuat) return <p role="status">Memuat katalog...</p>;
  if (error) {
    return (
      <div role="alert">
        <p>Gagal memuat: {error}</p>
        <button onClick={() => setPercobaan((n) => n + 1)}>Coba lagi</button>
      </div>
    );
  }
  if (buku.length === 0) return <p>Katalog masih kosong.</p>;
  return (
    <ul>
      {buku.slice(0, 3).map((b) => (
        <li key={b.id}>{b.judul}</li>
      ))}
    </ul>
  );
}
```

### Hasilnya

```
— Langsung setelah tampil —
Memuat katalog...

— Percobaan pertama gagal —
Gagal memuat: Server tidak bisa dihubungi
[Coba lagi]

— Setelah klik Coba lagi —
Memuat katalog...

— Data tiba —
• Laskar Pelangi
• Sang Pemimpi
• Bumi Manusia
```

| Bagian | Kenapa |
|---|---|
| Efek bergantung pada `percobaan` | "Coba lagi" cukup menaikkan angka, dan efek berjalan ulang |
| `let aktif` + pembersih | Kalau komponen sudah hilang (pengguna pindah halaman) saat data tiba, hasilnya diabaikan |
| `if (memuat) return ...` | Satu keadaan, satu tampilan, dengan `return` lebih awal |
| `role="status"`, `role="alert"` | Pembaca layar mengumumkan perubahan keadaan |

**Di mode pengembangan, efek berjalan dua kali** saat komponen pertama tampil. Itu `StrictMode` (bab 1)
yang sengaja memasang, membongkar, lalu memasang ulang komponen untuk memastikan pembersihmu benar. Tidak
terjadi saat online.

## 6.3 Pembersih dan *race condition*

Pencarian yang mengambil data setiap ketikan punya masalah: jawaban untuk "s" bisa tiba **setelah** jawaban
untuk "sa", sehingga hasil yang tampil salah. Solusinya pembersih yang membatalkan permintaan lama:

```jsx
useEffect(() => {
  const pengendali = new AbortController();
  fetch(`/api/buku?cari=${encodeURIComponent(kata)}`, { signal: pengendali.signal })
    .then((r) => r.json())
    .then(setHasil)
    .catch((e) => {
      if (e.name !== "AbortError") setError(e.message);
    });
  return () => pengendali.abort();   // kata berubah → batalkan permintaan lama
}, [kata]);
```

Pembersih juga wajib untuk timer (`clearInterval`) dan event listener di `window`
(`removeEventListener`). Tanpa itu, timer tetap berjalan setelah komponen hilang.

## 6.4 Yang bukan untuk `useEffect`

| Ingin | Jangan pakai efek | Pakai |
|---|---|---|
| Nilai turunan (total, hasil saring) | efek yang `setTotal(...)` setiap data berubah | hitung saat render (bab 4.3) |
| Reaksi atas klik | efek yang mengawasi state "sudah diklik" | kerjakan langsung di fungsi klik |
| Mengatur ulang state saat props berubah | efek yang `setX(awal)` | beri komponen `key` berbeda |

Efek hanya untuk **menyinkronkan dengan sesuatu di luar React**.

Pustaka seperti TanStack Query mengurus memuat, error, cache, dan *race condition* untukmu. Pakai setelah
memahami cara manualnya.

## Kesalahan umum

- `useEffect(async () => ...)`: fungsi efek tidak boleh async (harus mengembalikan pembersih, bukan
  Promise). Buat fungsi async di dalamnya, atau pakai `.then`.
- Dependensi kurang: efek memakai nilai lama.
- Efek yang mengubah state yang ada di dependensinya sendiri: render tanpa henti.
- Tidak menangani error dan keadaan kosong.
- Lupa pembersih untuk timer dan listener.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `kelas-react`:

```bash
npm run uji -- bab-06-effect-dan-fetch/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Hitung berapa kali efek jalan

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Tambahkan `console.log("efek jalan")` di efek `contoh/01-judul-tab.jsx`. Hitung berapa kali muncul saat halaman dibuka dan setiap klik. Lalu hapus array dependensinya dan bandingkan. Tulis di `jawaban.md`, termasuk kenapa awalnya muncul dua kali.

**Selesai kalau:**
- [ ] Bisa menjelaskan peran array dependensi dan StrictMode.

### Level 1: Hitung mundur

File: [`latihan/01-hitung-mundur.jsx`](latihan/01-hitung-mundur.jsx), [`latihan/01-hitung-mundur.test.jsx`](latihan/01-hitung-mundur.test.jsx)

`HitungMundur({ detik = 10 })` menampilkan `Sisa waktu: 10 detik` yang berkurang 1 setiap detik memakai `setInterval` di dalam efek. Di 0 tampil `Waktu habis` dan interval dihentikan. Interval juga harus dihentikan saat komponen hilang (pembersih).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Detail buku dengan empat keadaan

File: [`latihan/02-detail.jsx`](latihan/02-detail.jsx), [`latihan/02-detail.test.jsx`](latihan/02-detail.test.jsx)

`DetailBuku({ id, ambil })`: `ambil(id)` adalah fungsi async (diberikan dari luar) yang mengembalikan objek buku, `null` kalau tidak ada, atau melempar error. Tampilkan: `Memuat...` (`role="status"`); error → `Gagal memuat: <pesan>` dan tombol `Coba lagi` yang memanggil `ambil` lagi; `null` → `Buku tidak ditemukan`; berhasil → heading judul dan paragraf penulis. Saat `id` berubah, ambil ulang. Kalau jawaban untuk `id` lama tiba setelah `id` berganti, abaikan.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Pencarian dengan jeda dan pembatalan

File: [`latihan/03-pencarian.jsx`](latihan/03-pencarian.jsx), [`latihan/03-pencarian.test.jsx`](latihan/03-pencarian.test.jsx)

`Pencarian({ cari })` punya input `Cari judul`. `cari(kata, { signal })` mengembalikan Promise berisi array buku dan menghormati `AbortSignal`. Aturan: jangan memanggil `cari` setiap ketikan, tunggu sampai pengguna berhenti mengetik **300 ms** (*debounce*); kata kosong (setelah trim) tidak memanggil `cari` dan tidak menampilkan daftar; permintaan lama dibatalkan saat kata berubah (`signal.aborted` menjadi true) dan hasilnya tidak pernah tampil; tampilkan `Mencari...` selama menunggu jawaban, hasilnya sebagai `<ul>` judul, atau `Tidak ada hasil untuk "<kata>"`.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `useEffect` untuk sinkron dengan dunia luar: data, timer, judul, listener.
- Dependensi lengkap, pembersih untuk yang perlu dihentikan.
- Data dari server: empat keadaan, dan abaikan atau batalkan jawaban yang sudah basi.

Berikutnya: [Bab 7. React Router](../bab-07-react-router/materi.md)
