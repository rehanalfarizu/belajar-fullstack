# Bab 11. Performa dan Keamanan di Frontend

> Prasyarat: [Bab 10](../bab-10-menguji-komponen/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 11.1 XSS: React sudah melindungi, kecuali kamu mematikannya

Kode: `contoh/01-xss.jsx`

```jsx
const komentar = 'Bagus! <img src=x onerror="alert(\'dicuri\')">';
const situs = "javascript:alert('dicuri')";

export default function Xss() {
  return (
    <div>
      <h2>Aman: teks biasa</h2>
      <p>{komentar}</p>

      <h2>Berbahaya: dangerouslySetInnerHTML</h2>
      <p>(tidak dirender di contoh ini; lihat kode)</p>
      {/* <p dangerouslySetInnerHTML={{ __html: komentar }} /> */}

      <h2>Tautan dari pengguna</h2>
      <p>{situs.startsWith("https://") ? <a href={situs}>Situs</a> : "Tautan ditolak"}</p>
    </div>
  );
}
```

### Hasilnya

```
## Aman: teks biasa
Bagus! <img src=x onerror="alert('dicuri')">
## Berbahaya: dangerouslySetInnerHTML
(tidak dirender di contoh ini; lihat kode)
## Tautan dari pengguna
Tautan ditolak
```

| Cara menampilkan | Aman? |
|---|---|
| `{teks}` di JSX | **Ya.** React mengubah `<` menjadi teks biasa, sama seperti `textContent` di Kelas JavaScript bab 9. |
| `dangerouslySetInnerHTML={{ __html: teks }}` | **Tidak**, kalau teksnya dari pengguna. Namanya sengaja menakutkan. |
| `<a href={dariPengguna}>` | **Tidak** kalau tidak diperiksa: `javascript:...` dijalankan saat diklik. Izinkan hanya `https://` dan `http://`. |

Kalau benar-benar harus menampilkan HTML dari pengguna (misalnya isi artikel dari editor teks), bersihkan
dulu dengan pustaka khusus seperti DOMPurify, jangan dengan regex buatan sendiri.

## 11.2 Rahasia tidak boleh ada di frontend

Semua kode frontend dikirim ke browser pengguna dan bisa dibaca siapa saja (DevTools → Sources).

- Variabel lingkungan Vite yang diawali `VITE_` (`import.meta.env.VITE_ALAMAT_API`) **ikut masuk** ke file
  JavaScript. Pakai hanya untuk hal yang memang publik, seperti alamat API.
- Kunci API berbayar, `JWT_SECRET`, password database: hanya di backend.
- Token login: cookie `HttpOnly` dari backend (Kelas Node bab 10), bukan `localStorage`.
- Pemeriksaan hak akses di frontend (menyembunyikan tombol) hanya untuk kenyamanan. Backend tetap
  memeriksa (Kelas Node bab 11).

## 11.3 Performa: ukur dulu

React sudah cepat untuk kebanyakan aplikasi. Optimasi tanpa mengukur biasanya membuat kode lebih rumit tanpa
hasil. Alat ukur:

- **React Developer Tools → Profiler**: rekam interaksi, lihat komponen mana yang dirender dan berapa lama.
  Centang "Highlight updates when components render" untuk melihat render secara langsung.
- **Lighthouse** di Chrome DevTools: ukuran file, kecepatan tampil pertama.

Kalau sudah terbukti lambat, alatnya:

Kode: `contoh/02-memo.jsx`

```jsx
import { memo, useCallback, useMemo, useState } from "react";

function hitungLambat(angka) {
  let hasil = 0;
  for (let i = 0; i < 2_000_000; i++) hasil += angka[i % angka.length];
  return hasil;
}

const Tombol = memo(function Tombol({ onKlik, children }) {
  console.log("render Tombol", children);
  return <button onClick={onKlik}>{children}</button>;
});

export default function Memo() {
  const [teks, setTeks] = useState("");
  const [angka, setAngka] = useState([1, 2, 3]);

  const total = useMemo(() => hitungLambat(angka), [angka]);           // dihitung ulang hanya kalau angka berubah
  const tambah = useCallback(() => setAngka((a) => [...a, a.length + 1]), []);  // fungsi yang sama setiap render

  return (
    <div>
      <label htmlFor="t">Ketik bebas</label>
      <input id="t" value={teks} onChange={(e) => setTeks(e.target.value)} />
      <p>Total: {total}</p>
      <Tombol onKlik={tambah}>Tambah angka</Tombol>
    </div>
  );
}
```

| Alat | Fungsi | Kapan |
|---|---|---|
| `useMemo(() => hitung(), [deps])` | Simpan **hasil** perhitungan, hitung ulang hanya kalau deps berubah | Perhitungan yang terukur lambat |
| `memo(Komponen)` | Lewati render ulang kalau props sama persis | Komponen berat yang induknya sering render ulang |
| `useCallback(fn, [deps])` | Simpan **fungsi** yang sama antar render | Fungsi yang dioper ke komponen `memo`, atau ada di dependensi efek |

Buka contoh di galeri dan Console: mengetik di input tidak mencetak "render Tombol", karena `Tombol` di-`memo`
dan `tambah` dibuat dengan `useCallback`. Hapus `useCallback` dan lihat bedanya: setiap ketikan membuat
fungsi baru, props berbeda, dan `memo` tidak berguna.

(React Compiler, yang mulai banyak dipakai, menambahkan memo semacam ini secara otomatis. Tetap pahami cara
kerjanya untuk membaca kode dan memperbaiki masalah.)

## 11.4 Memuat seperlunya: `lazy`

```jsx
const HalamanLaporan = lazy(() => import("./HalamanLaporan.jsx"));

<Suspense fallback={<p>Memuat halaman...</p>}>
  <HalamanLaporan />
</Suspense>
```

Kode halaman laporan baru diunduh saat pertama kali dibutuhkan. Cocok untuk halaman yang besar dan jarang
dibuka (laporan petugas, grafik). Galeri kelas ini memakai cara yang sama.

## 11.5 Error boundary

Kalau satu komponen melempar error saat render, React menghapus **seluruh** aplikasi dari layar. *Error
boundary* menangkap error di bagian bawahnya dan menampilkan cadangan. Saat ini error boundary hanya bisa
dibuat dengan **class component** (satu-satunya tempat di kelas ini yang memakai class):

```jsx
class PenangkapError extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) return <p role="alert">Terjadi kesalahan.</p>;
    return this.props.children;
  }
}
```

Error di event handler dan kode async **tidak** ditangkap. Itu ditangani dengan `try`/`catch` biasa.

## Kesalahan umum

- `dangerouslySetInnerHTML` dengan data pengguna.
- `href` dari pengguna tanpa pemeriksaan protokol.
- Kunci API di variabel `VITE_` atau ditulis di kode.
- `useMemo`/`useCallback` di semua tempat tanpa mengukur.
- Satu error kecil membuat layar putih total karena tidak ada error boundary.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-11-performa-dan-keamanan/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Profiler

Tidak ada kode, jawab di `latihan/jawaban.md`.

Pasang React Developer Tools. Buka `contoh/02-memo.jsx` di galeri, rekam dengan Profiler sambil mengetik lima huruf, lalu ulangi setelah menghapus `useMemo`. Catat waktu render di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa membaca hasil Profiler.

### Level 1: Komentar yang aman

File: [`latihan/01-komentar.jsx`](latihan/01-komentar.jsx), [`latihan/01-komentar.test.jsx`](latihan/01-komentar.test.jsx)

`Komentar({ nama, teks, situs })` merender `<article>` berisi `<h3>` nama, `<p>` teks (sebagai teks biasa, tidak pernah HTML), dan tautan `Situs <nama>` ke `situs` **hanya kalau** `situs` diawali `https://` atau `http://` (tanpa beda huruf besar), dengan `rel="noopener noreferrer"` dan `target="_blank"`. Selain itu tidak ada tautan.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Hitung hanya kalau perlu

File: [`latihan/02-ringkasan.jsx`](latihan/02-ringkasan.jsx), [`latihan/02-ringkasan.test.jsx`](latihan/02-ringkasan.test.jsx)

`Ringkasan({ buku, hitung })`: `hitung(buku)` adalah fungsi mahal yang mengembalikan angka. Tampilkan `Skor koleksi: <hasil>` dan sebuah input `Catatan` yang state-nya ada di komponen ini. Mengetik di catatan **tidak boleh** memanggil `hitung` lagi; `hitung` hanya dipanggil ulang kalau `buku` (array) berganti. Tambahkan juga komponen anak `TombolSegarkan` yang dibungkus `memo` dan menerima `onSegarkan`; uji menghitung berapa kali ia dirender lewat props `catat`, dan mengetik di catatan tidak boleh membuatnya render ulang. `onSegarkan` memanggil props `onSegarkan` milik `Ringkasan`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Error boundary dan lazy

File: [`latihan/03-penangkap.jsx`](latihan/03-penangkap.jsx), [`latihan/03-penangkap.test.jsx`](latihan/03-penangkap.test.jsx), [`latihan/laporan.jsx`](latihan/laporan.jsx)

Export class `PenangkapError` yang menangkap error render di anak-anaknya dan menampilkan alert `Bagian ini gagal dimuat.` beserta tombol `Coba lagi` yang mengosongkan error dan merender ulang anaknya. Props `cadangan` (opsional) menggantikan tampilan bawaan. Export juga default `Dasbor` yang memuat `./laporan.jsx` dengan `lazy` di dalam `Suspense` (fallback `Memuat laporan...`) dan `PenangkapError`, tapi hanya setelah tombol `Buka laporan` diklik.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `{teks}` aman. `dangerouslySetInnerHTML` dan `href` dari pengguna tidak.
- Semua kode frontend publik: rahasia hanya di backend.
- Ukur dulu dengan Profiler, baru `useMemo`/`memo`/`useCallback`/`lazy`.
- Error boundary supaya satu error tidak mematikan seluruh layar.

Berikutnya: [Bab 12. Proyek: perpustakaan](../bab-12-proyek-perpustakaan/materi.md)
