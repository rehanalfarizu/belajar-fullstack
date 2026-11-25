# Kunci Jawaban: Context dan Berbagi State

Perilaku Provider, `useContext`, dan error dari custom hook sudah dicek dengan React 19 di browser.

---

## Soal 1

Contoh:

```text
App (keranjang)
└── HalamanToko         ← meneruskan
    └── DaftarProduk    ← meneruskan
        └── KartuProduk ← meneruskan
            └── TombolBeli  ← butuh fungsi tambahKeKeranjang
```

Merepotkan karena setiap komponen di tengah harus menerima dan meneruskan props yang tidak
dipakainya. Kalau nama atau bentuk datanya berubah, semua komponen di jalur itu ikut diubah, dan
komponen-komponen itu sulit dipakai ulang di tempat lain.

## Soal 2

```jsx
import { createContext, useContext, useState } from "react";

const TemaContext = createContext(null);

export function TemaProvider({ children }) {
  const [tema, setTema] = useState("terang");
  const gantiTema = () => setTema((t) => (t === "terang" ? "gelap" : "terang"));

  return (
    <TemaContext.Provider value={{ tema, gantiTema }}>
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error("useTema harus dipakai di dalam <TemaProvider>");
  return ctx;
}
```

## Soal 3

Tanpa Provider, `useContext(TemaContext)` mengembalikan nilai bawaan `null`. Destructuring
`const { tema, gantiTema } = null` langsung error: `Cannot destructure property 'tema' of ... as
it is null`, yang tidak menjelaskan penyebab sebenarnya.

Custom hook yang mengecek `if (!ctx) throw new Error("useTema harus dipakai di dalam
<TemaProvider>")` memberi pesan yang langsung menunjuk ke penyebabnya.

## Soal 4

a. **Context**
b. **Tidak** (state lokal, atau URL kalau ingin bisa dibagikan)
c. **Context**
d. **Tidak** (state lokal di komponen tombol atau form)
e. **Context** (dipakai di dua tempat yang berjauhan di pohon komponen)

## Soal 5

State hanya hidup di memori. Memuat ulang halaman menjalankan aplikasi dari awal, jadi `useState`
kembali ke nilai awal `"terang"`.

```jsx
const [tema, setTema] = useState(() => localStorage.getItem("tema") ?? "terang");

useEffect(() => {
  localStorage.setItem("tema", tema);
}, [tema]);
```

## Soal 6

Setiap kali **salah satu** nilai di context berubah (misalnya satu huruf diketik di form), semua
komponen yang memakai `AppContext` ikut digambar ulang, termasuk navbar, keranjang, dan daftar
notifikasi yang tidak ada hubungannya. Aplikasi terasa lambat seiring bertambahnya komponen.

Saran: pisahkan context per kebutuhan (`AuthContext`, `TemaContext`, `KeranjangContext`,
`NotifikasiContext`), dan isi form tetap sebagai state lokal di halaman form.

## Soal 7

`Navbar` memakai `useAuth()` tapi berada **di luar** `AuthProvider`, jadi tidak mendapat nilai
context. Pindahkan Provider ke atas semua komponen yang membutuhkannya:

```jsx
function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>...</Routes>
    </AuthProvider>
  );
}
```
