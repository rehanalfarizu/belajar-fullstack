# Context dan Berbagi State: Data yang Dibutuhkan Banyak Komponen

> Waktu baca: 25 menit. Prasyarat: [state dan event](../../02-react-hooks/01-state-dan-event/teori.md)
> (bagian "di mana state disimpan") dan [useRef, useReducer, dan custom hook](../../02-react-hooks/03-useref-usereducer-dan-custom-hook/teori.md).
> Contoh dicek dengan React 19 di browser.

## Kenapa ini penting

Data user yang sedang login dibutuhkan navbar, halaman profil, tombol pesan, dan rute terlindungi.
Tema gelap/terang dibutuhkan hampir semua komponen. Kalau semuanya dikirim lewat props dari `App`,
props harus "dioper" melewati banyak komponen yang tidak membutuhkannya.

Context menyediakan data untuk seluruh bagian pohon komponen tanpa oper-mengoper. Ini juga
fondasi semua library state management (Redux, Zustand) yang mungkin kamu temui nanti.

## Masalahnya: props berantai

```text
App (user)
└── Layout          ← tidak butuh user, hanya meneruskan
    └── Header      ← tidak butuh user, hanya meneruskan
        └── MenuUser  ← butuh user
```

Ini disebut *prop drilling*. Satu-dua tingkat masih wajar. Lima tingkat, dan setiap komponen di
tengah harus tahu tentang `user` hanya untuk meneruskannya.

## Context dalam tiga langkah

### 1. Buat context

```jsx
// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
```

### 2. Sediakan nilainya dengan Provider

```jsx
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const masuk = (dataUser) => setUser(dataUser);
  const keluar = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, masuk, keluar }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### 3. Pakai di komponen mana pun di dalamnya

```jsx
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  }
  return ctx;
}

// di main.jsx atau App.jsx
<AuthProvider>
  <App />
</AuthProvider>

// di komponen mana pun
function MenuUser() {
  const { user, keluar } = useAuth();
  if (!user) return <Link to="/login">Masuk</Link>;
  return <button onClick={keluar}>Keluar ({user.nama})</button>;
}
```

Analogi: Provider adalah **pemancar radio**, dan `useContext` adalah **radio** di rumah mana pun
dalam jangkauannya. Rumah-rumah di antaranya tidak perlu meneruskan siaran.

Custom hook `useAuth` membungkus `useContext` dan memberi pesan jelas kalau lupa memasang
Provider. Tanpa itu, `useContext` diam-diam mengembalikan `null`, dan error baru muncul di tempat
lain (`Cannot read properties of null`).

## Context + reducer

Untuk state dengan banyak aksi, gabungkan Context dengan `useReducer`:

```jsx
const KeranjangContext = createContext(null);

export function KeranjangProvider({ children }) {
  const [items, dispatch] = useReducer(reducerKeranjang, []);
  return (
    <KeranjangContext.Provider value={{ items, dispatch }}>
      {children}
    </KeranjangContext.Provider>
  );
}
```

Semua aturan perubahan keranjang ada di reducer, dan komponen mana pun bisa membaca isi keranjang
atau mengirim action.

## Menyimpan supaya tidak hilang saat dimuat ulang

State di Context hilang saat halaman dimuat ulang. Untuk data seperti isi keranjang atau tema,
simpan juga ke `localStorage` dengan efek:

```jsx
const [tema, setTema] = useState(() => localStorage.getItem("tema") ?? "terang");

useEffect(() => {
  localStorage.setItem("tema", tema);
}, [tema]);
```

`useState(() => ...)` membaca `localStorage` hanya sekali saat awal. Ingat aturan dari topik DOM:
object disimpan dengan `JSON.stringify`, dibaca dengan `JSON.parse` di dalam `try/catch`.

Untuk token login, cara penyimpanan yang aman (`localStorage` atau cookie `httpOnly`) dibahas di
Fase 5, karena berkaitan dengan keamanan XSS.

## Kapan memakai Context, kapan tidak

| Cocok untuk Context | Tidak perlu Context |
|---|---|
| User yang login, peran, token | Isian form di satu halaman |
| Tema, bahasa | Buka/tutup satu modal |
| Keranjang belanja yang dipakai banyak halaman | Data yang hanya dipakai induk dan anak langsungnya |
| Notifikasi/toast global | Data dari API untuk satu halaman |

Catatan performa: setiap kali `value` Provider berubah, **semua** komponen yang memakai context itu
digambar ulang. Karena itu jangan memasukkan semua state aplikasi ke satu context besar. Pisahkan
per kebutuhan (`AuthContext`, `TemaContext`, `KeranjangContext`). Praktikum *split context* dan
*context selector* membahas ini lebih dalam.

## Kesalahan umum

- **Lupa memasang Provider**, lalu `useContext` mengembalikan `null` atau nilai bawaan.
- **Provider di posisi yang salah**: komponen yang memakai context berada di luar Provider.
- **Satu context raksasa** untuk semua hal.
- **Context untuk data yang hanya dipakai satu-dua komponen.**
- **Mengira Context menyimpan data permanen**; data hilang saat dimuat ulang kecuali disimpan.

## Ringkasan

- Context menghindari props berantai: `createContext` → `Provider value` → `useContext`.
- Bungkus dengan custom hook (`useAuth`) yang memberi error jelas kalau Provider tidak ada.
- Gabungkan dengan `useReducer` untuk state dengan banyak aksi.
- Simpan ke `localStorage` dengan efek kalau perlu bertahan setelah dimuat ulang.
- Pisahkan context per kebutuhan; jangan untuk semua state.

## Lanjut

- Praktikum: [context API](../../../materi-praktikum/04-latihan-state/soal/01-context-api.md),
  [split context](../../../materi-praktikum/04-latihan-state/soal/02-split-context.md),
  [context selector](../../../materi-praktikum/04-latihan-state/soal/03-context-selector.md), dan
  [persist state](../../../materi-praktikum/04-latihan-state/soal/04-persist-state.md).
- Topik berikutnya: [Form terkendali dan validasi](../../05-form-handling/01-form-terkendali-dan-validasi/teori.md).
