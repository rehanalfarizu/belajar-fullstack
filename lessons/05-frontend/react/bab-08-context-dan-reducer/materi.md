# Bab 8. State Bersama: Context dan Reducer

> Prasyarat: [Bab 7](../bab-07-react-router/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 8.1 Mengangkat state

Kalau dua komponen butuh data yang sama (tombol "Pinjam" di katalog dan angka di navbar), state disimpan di
**induk bersama terdekat** lalu dioper lewat props. Ini disebut *lifting state up*, dan untuk kebanyakan
kasus sudah cukup.

Masalahnya muncul kalau komponen yang butuh berada sangat jauh: props harus dioper lewat lima komponen yang
tidak memakainya (*prop drilling*). Untuk itu ada **context**.

## 8.2 `useReducer`: aturan perubahan di satu tempat

Kode: `contoh/01-reducer.jsx`

```jsx
import { useReducer } from "react";

function reducer(state, aksi) {
  switch (aksi.type) {
    case "masuk":
      return { ...state, antrean: state.antrean + 1 };
    case "layani":
      return state.antrean === 0 ? state : { antrean: state.antrean - 1, dilayani: state.dilayani + 1 };
    case "tutup":
      return { antrean: 0, dilayani: state.dilayani };
    default:
      throw new Error(`Aksi tidak dikenal: ${aksi.type}`);
  }
}

export default function Antrean() {
  const [state, dispatch] = useReducer(reducer, { antrean: 0, dilayani: 0 });
  return (
    <div>
      <p>
        Antrean: {state.antrean} · Dilayani hari ini: {state.dilayani}
      </p>
      <button onClick={() => dispatch({ type: "masuk" })}>Pengunjung datang</button>
      <button onClick={() => dispatch({ type: "layani" })}>Layani</button>
      <button onClick={() => dispatch({ type: "tutup" })}>Tutup loket</button>
    </div>
  );
}
```

### Hasilnya

```
— Dua datang, satu dilayani —
Antrean: 1 · Dilayani hari ini: 1
[Pengunjung datang] [Layani] [Tutup loket]

— Tutup loket, lalu Layani —
Antrean: 0 · Dilayani hari ini: 1
[Pengunjung datang] [Layani] [Tutup loket]
```

| Bagian | Arti |
|---|---|
| `reducer(state, aksi)` | **Fungsi murni**: dari state lama dan satu aksi, hitung state baru. Tidak mengubah apa pun. |
| `dispatch({ type: "masuk" })` | Kirim aksi. React memanggil reducer dan menyimpan hasilnya. |
| `{ type, ...data }` | Bentuk aksi yang umum: jenis aksi + data tambahan (misalnya `{ type: "hapus", id: 3 }`) |
| `default: throw` | Salah ketik nama aksi langsung ketahuan |

Kapan `useReducer` lebih baik dari beberapa `useState`: state punya beberapa bagian yang berubah bersama,
dan aturannya cukup banyak. Semua aturan ada di satu fungsi murni yang bisa diuji tanpa React.

## 8.3 Context: berbagi tanpa mengoper props

Kode: `contoh/02-context.jsx`

```jsx
import { createContext, useContext, useState } from "react";

const PenggunaContext = createContext(null);

function PenyediaPengguna({ children }) {
  const [pengguna, setPengguna] = useState(null);
  const masuk = (nama) => setPengguna({ nama });
  const keluar = () => setPengguna(null);
  return <PenggunaContext value={{ pengguna, masuk, keluar }}>{children}</PenggunaContext>;
}

function usePengguna() {
  const isi = useContext(PenggunaContext);
  if (!isi) throw new Error("usePengguna harus dipakai di dalam PenyediaPengguna");
  return isi;
}

// Dua komponen yang berjauhan, tanpa saling mengoper props
function Kepala() {
  const { pengguna, keluar } = usePengguna();
  return (
    <header>
      {pengguna ? (
        <p>
          Halo, {pengguna.nama} <button onClick={keluar}>Keluar</button>
        </p>
      ) : (
        <p>Belum masuk</p>
      )}
    </header>
  );
}

function HalamanMasuk() {
  const { pengguna, masuk } = usePengguna();
  if (pengguna) return <p>Selamat membaca.</p>;
  return <button onClick={() => masuk("Sari")}>Masuk sebagai Sari</button>;
}

export default function Aplikasi() {
  return (
    <PenyediaPengguna>
      <Kepala />
      <main>
        <HalamanMasuk />
      </main>
    </PenyediaPengguna>
  );
}
```

### Hasilnya

```
— Awal —
Belum masuk
[Masuk sebagai Sari]

— Setelah masuk —
Halo, Sari [Keluar]
Selamat membaca.

— Setelah keluar —
Belum masuk
[Masuk sebagai Sari]
```

| Langkah | Kode |
|---|---|
| 1. Buat | `const XContext = createContext(null)` |
| 2. Sediakan | `<XContext value={...}>{children}</XContext>` di komponen penyedia |
| 3. Pakai | `useContext(XContext)` di komponen mana pun **di dalam** penyedia |

(React versi lama menulis `<XContext.Provider value>`. Keduanya bekerja.)

Pola yang dipakai di contoh, dan di kebanyakan proyek: penyedia + **custom hook** `usePengguna()` yang
melempar error kalau dipakai di luar penyedia. Komponen lain cukup memanggil `usePengguna()`, tanpa tahu
context ada.

## 8.4 Kapan memakai apa

| Data | Tempat |
|---|---|
| Dipakai satu komponen | `useState` di komponen itu |
| Dipakai beberapa komponen yang berdekatan | angkat ke induk bersama, oper lewat props |
| Dipakai di banyak tempat yang berjauhan (pengguna login, tema, keranjang) | context |
| Data dari server | tetap di komponen atau custom hook yang mengambilnya (bab 9); pustaka seperti TanStack Query untuk aplikasi besar |
| Filter dan pencarian | alamat (bab 7.3) |

Setiap kali nilai context berubah, **semua** komponen yang memakainya dirender ulang. Jangan taruh semua
state aplikasi dalam satu context besar.

## Kesalahan umum

- `useContext` di luar penyedia, sehingga mendapat nilai bawaan (`null`) dan error membingungkan.
- Reducer yang mengubah `state` langsung (`state.buku.push(...)`).
- Memakai context untuk semua state, padahal cukup props.
- Lupa `default` di `switch` reducer: aksi salah ketik diam-diam mengembalikan `undefined`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-08-context-dan-reducer/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Prop drilling

Tidak ada kode, jawab di `latihan/jawaban.md`.

Gambar pohon komponen `contoh/02-context.jsx`. Lalu tulis di `jawaban.md` bagaimana kodenya kalau tanpa context: props apa saja yang harus dioper, lewat komponen mana.

**Selesai kalau:**
- [ ] Bisa menjelaskan masalah yang diselesaikan context.

### Level 1: Reducer daftar pinjam

File: [`latihan/01-reducer.js`](latihan/01-reducer.js), [`latihan/01-reducer.test.jsx`](latihan/01-reducer.test.jsx)

Export `AWAL` (`{ buku: [], pesan: "" }`) dan fungsi murni `keranjangReducer(state, aksi)`. Aksi: `{ type: "tambah", buku }` menambah buku kecuali sudah ada (pesan `"<judul> sudah ada di daftar"`), stoknya 0 (`"<judul> sedang habis"`), atau daftar sudah 3 (`"Daftar penuh (maksimal 3 buku)"`); kalau ditolak, `buku` tidak berubah dan pesan diisi; kalau berhasil, pesan dikosongkan. `{ type: "hapus", id }` dan `{ type: "kosongkan" }`. Aksi lain melempar error. State lama tidak boleh diubah.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Tema terang dan gelap

File: [`latihan/02-tema.jsx`](latihan/02-tema.jsx), [`latihan/02-tema.test.jsx`](latihan/02-tema.test.jsx)

Export `PenyediaTema` (menyimpan `"terang"` atau `"gelap"`, awal dari props `awal`, bawaan `"terang"`), hook `useTema()` yang mengembalikan `{ tema, alihkan }` dan melempar error `useTema harus dipakai di dalam PenyediaTema` di luar penyedia, dan komponen `TombolTema` yang bertuliskan `Mode gelap` saat terang dan `Mode terang` saat gelap. Penyedia membungkus anak-anaknya dengan `<div data-tema={tema}>`. Default export berisi contoh pemakaian.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Daftar pinjam bersama

File: [`latihan/03-keranjang.jsx`](latihan/03-keranjang.jsx), [`latihan/03-keranjang.test.jsx`](latihan/03-keranjang.test.jsx), [`latihan/buku.js`](latihan/buku.js)

Pakai reducer Level 1 dengan `useReducer` di dalam context. Export: `PenyediaKeranjang`, hook `useKeranjang()` (`{ buku, pesan, tambah(buku), hapus(id), kosongkan() }`), `TombolPinjam({ buku })` (teks `Pinjam`, atau `Sudah di daftar` dan `disabled` kalau sudah ada; `aria-label` `Pinjam <judul>`), `JumlahKeranjang` (teks `Daftar pinjam (2)`), dan `DaftarKeranjang` (pesan dengan `role="status"` kalau ada, `<ul>` judul dengan tombol `Hapus <judul>`, tombol `Kosongkan` kalau tidak kosong). Komponen-komponen ini dipasang berjauhan tanpa mengoper props.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Angkat state ke induk bersama dulu. Context untuk data yang dipakai jauh dan di banyak tempat.
- `useReducer`: semua aturan perubahan dalam satu fungsi murni.
- Penyedia + custom hook yang menjaga dirinya dipakai di dalam penyedia.

Berikutnya: [Bab 9. Custom hook](../bab-09-custom-hook/materi.md)
