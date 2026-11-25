# useRef, useReducer, dan Custom Hook

> Waktu baca: 25 menit. Prasyarat: [useEffect dan mengambil data](../02-useeffect-dan-mengambil-data/teori.md).
> Contoh dicek dengan React 19 di browser.

## Kenapa ini penting

`useState` dan `useEffect` sudah cukup untuk sebagian besar komponen. Tiga alat di topik ini
menyelesaikan masalah yang muncul saat aplikasi membesar:

- **useRef**: menyimpan sesuatu tanpa memicu render, dan memegang elemen DOM.
- **useReducer**: merapikan state yang perubahannya banyak macam.
- **Custom hook**: memakai ulang logika (bukan tampilan) di banyak komponen.

## useRef: kotak yang tidak memicu render

```jsx
import { useRef } from "react";

const ref = useRef(nilaiAwal);
ref.current; // baca
ref.current = nilaiBaru; // ubah, TANPA render ulang
```

`useRef` mengembalikan object `{ current: ... }` yang **sama** di setiap render. Mengubah
`ref.current` tidak membuat React menggambar ulang.

### Kegunaan 1: memegang elemen DOM

```jsx
function KolomCari() {
  const inputRef = useRef(null);

  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Cari</button>
    </>
  );
}
```

Atribut `ref={inputRef}` membuat React mengisi `inputRef.current` dengan elemen `<input>`
sungguhan. Pakai untuk hal yang tidak bisa dilakukan dengan state: memfokuskan isian, menggulir ke
elemen tertentu, mengukur ukuran elemen.

### Kegunaan 2: menyimpan nilai yang tidak ditampilkan

ID dari `setInterval`, permintaan yang sedang berjalan, nilai sebelumnya, jumlah klik untuk
analitik. Bedanya dengan state, hasil percobaan nyata:

| Aksi | Tampilan `{jumlahRef.current}` |
|---|---|
| Klik dua kali (ref jadi 2) | tetap **0**, tidak ada render ulang |
| Render ulang karena state lain | baru menampilkan **2** |

Aturan praktis: **kalau nilainya ditampilkan, pakai state. Kalau tidak ditampilkan, ref boleh.**
Jangan membaca atau menulis `ref.current` di tengah render untuk menentukan tampilan.

### useCallback dan useMemo sekilas

Setiap render membuat fungsi dan object baru. Biasanya itu tidak masalah. `useCallback` (menyimpan
fungsi yang sama antar-render) dan `useMemo` (menyimpan hasil hitungan mahal) baru diperlukan saat
ada masalah performa yang terukur, atau saat fungsi itu menjadi dependensi efek. Jangan memakainya
di mana-mana "untuk jaga-jaga"; kodenya jadi lebih sulit dibaca tanpa manfaat.

## useReducer: aturan perubahan di satu tempat

Saat satu state bisa berubah dengan banyak cara (tambah, tandai, hapus, ubah, kosongkan), fungsi
`setX` tersebar di banyak handler. `useReducer` mengumpulkan semua aturan perubahan di satu fungsi.

```jsx
import { useReducer } from "react";

function reducerTugas(state, action) {
  switch (action.type) {
    case "tambah":
      return [...state, { id: action.id, judul: action.judul, selesai: false }];
    case "tandai":
      return state.map((t) => (t.id === action.id ? { ...t, selesai: !t.selesai } : t));
    case "hapus":
      return state.filter((t) => t.id !== action.id);
    default:
      throw new Error(`Aksi tidak dikenal: ${action.type}`);
  }
}

function DaftarTugas() {
  const [tugas, dispatch] = useReducer(reducerTugas, []);

  return (
    <button onClick={() => dispatch({ type: "tambah", id: Date.now(), judul: "Belajar" })}>
      Tambah
    </button>
  );
}
```

- **Reducer** adalah fungsi `(stateLama, action) => stateBaru`. Isinya pola CRUD yang sama dengan
  yang kamu pelajari di Fase 2.
- **Action** adalah object yang menjelaskan **apa yang terjadi**: `{ type: "hapus", id: 3 }`.
- **`dispatch(action)`** mengirim action ke reducer, lalu React menyimpan hasilnya dan menggambar ulang.

Reducer harus **murni**: hanya menghitung state baru dari input, tanpa fetch, tanpa `console.log`
yang penting, tanpa mengubah state lama. Keuntungannya, reducer bisa diuji seperti fungsi biasa:

```javascript
reducerTugas([{ id: 1, judul: "x", selesai: false }], { type: "tandai", id: 1 });
// [{ id: 1, judul: "x", selesai: true }]
```

| Pakai `useState` | Pakai `useReducer` |
|---|---|
| Nilai sederhana: teks isian, buka/tutup, angka | Daftar dengan banyak jenis perubahan |
| Satu atau dua cara mengubah | Beberapa nilai yang berubah bersamaan |
| | Aturan perubahan ingin diuji terpisah |

## Custom hook: memakai ulang logika

Komponen memakai ulang **tampilan**. Custom hook memakai ulang **logika yang memakai hook**.

Misalnya beberapa komponen perlu tahu lebar layar:

```jsx
import { useEffect, useState } from "react";

function useLebarLayar() {
  const [lebar, setLebar] = useState(window.innerWidth);

  useEffect(() => {
    function catat() {
      setLebar(window.innerWidth);
    }
    window.addEventListener("resize", catat);
    return () => window.removeEventListener("resize", catat);
  }, []);

  return lebar;
}

function Navbar() {
  const lebar = useLebarLayar();
  return lebar < 768 ? <MenuHamburger /> : <MenuLengkap />;
}
```

- Nama **wajib** diawali `use`, supaya React (dan ESLint) tahu fungsi ini memakai hook dan aturan
  hook berlaku.
- Custom hook hanyalah fungsi biasa yang memanggil hook lain, lalu mengembalikan apa pun yang
  berguna: nilai, array, atau object.
- Setiap komponen yang memanggil custom hook mendapat **state sendiri-sendiri**. Dua komponen yang
  memanggil `useLebarLayar` tidak berbagi state; masing-masing punya `lebar` dan pendengar
  `resize` sendiri. (Untuk benar-benar berbagi data, lihat topik Context.)

Kapan membuat custom hook? Saat kamu menyalin kombinasi `useState` + `useEffect` yang sama ke
komponen kedua. Itu tanda logikanya layak diberi nama.

## Kesalahan umum

- **Memakai ref untuk nilai yang ditampilkan**, lalu bingung kenapa layar tidak berubah.
- **Membaca `ref.current` elemen DOM saat render pertama**, padahal elemennya belum ada
  (`null`). Baca di event handler atau efek.
- **`useCallback`/`useMemo` di mana-mana** tanpa alasan.
- **Reducer yang mengubah state lama** (`state.push(...)`) atau melakukan fetch.
- **Custom hook tanpa awalan `use`.**
- **Mengira custom hook berbagi state** antar-komponen.

## Ringkasan

- `useRef`: `{ current }` yang bertahan antar-render tanpa memicu render. Untuk elemen DOM dan nilai
  yang tidak ditampilkan.
- `useReducer(reducer, awal)` → `[state, dispatch]`. Reducer murni `(state, action) => stateBaru`.
- Custom hook: fungsi berawalan `use` yang membungkus logika hook untuk dipakai ulang; setiap
  pemakai punya state sendiri.

## Lanjut

- Praktikum: [useRef dan useCallback](../../../materi-praktikum/02-latihan-hooks/soal/02-useRef-useCallback.md),
  [useContext dan useReducer](../../../materi-praktikum/02-latihan-hooks/soal/03-useContext-useReducer.md),
  dan [custom hooks](../../../materi-praktikum/02-latihan-hooks/soal/04-custom-hooks.md).
- Topik berikutnya: [Context dan berbagi state](../../04-state-management/01-context-dan-berbagi-state/teori.md).
