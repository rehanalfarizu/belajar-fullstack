# Bab 9. Custom Hook

> Prasyarat: [Bab 8](../bab-08-context-dan-reducer/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Di bab 6 kamu menulis logika "ambil data dengan empat keadaan dan abaikan jawaban basi" di dalam komponen.
Kalau ada lima halaman yang mengambil data, logika itu ditulis lima kali. **Custom hook** memindahkan logika
ber-state ke fungsi sendiri yang bisa dipakai ulang.

## 9.1 Bentuknya

Kode: `contoh/01-use-penyimpanan.jsx`

```jsx
import { useEffect, useState } from "react";

// Custom hook: fungsi biasa yang namanya diawali "use" dan memanggil hook lain.
export function usePenyimpanan(kunci, awal) {
  const [nilai, setNilai] = useState(() => {
    try {
      const tersimpan = localStorage.getItem(kunci);
      return tersimpan === null ? awal : JSON.parse(tersimpan);
    } catch {
      return awal;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch {
      // penyimpanan penuh atau diblokir: aplikasi tetap jalan
    }
  }, [kunci, nilai]);

  return [nilai, setNilai];
}

export default function Catatan() {
  const [catatan, setCatatan] = usePenyimpanan("catatan-pustakawan", "");
  return (
    <div>
      <label htmlFor="catatan">Catatan (tersimpan otomatis)</label>
      <textarea id="catatan" value={catatan} onChange={(e) => setCatatan(e.target.value)} />
      <p>{catatan.length} karakter</p>
    </div>
  );
}
```

### Hasilnya

```
— Setelah mengetik —
Catatan (tersimpan otomatis) [Rak 3 penuh]
11 karakter

— Isi localStorage: "Rak 3 penuh" —
Catatan (tersimpan otomatis) [Rak 3 penuh]
11 karakter
```

| Aturan | Kenapa |
|---|---|
| Nama diawali `use` | Tanda bagi React dan ESLint bahwa fungsi ini memanggil hook, sehingga aturan hook berlaku |
| Boleh memanggil hook lain | Itulah isinya: `useState`, `useEffect`, bahkan custom hook lain |
| Dipanggil di tingkat atas komponen | Sama seperti hook bawaan: tidak di dalam `if` atau perulangan |
| Setiap pemakaian punya state sendiri | Dua komponen yang memanggil `usePenyimpanan` tidak berbagi state. Yang dibagi adalah **logikanya**. |

Custom hook mengembalikan apa saja yang berguna: nilai, array seperti `useState`, atau objek.

`usePenyimpanan` adalah versi React dari `simpan.mjs` di proyek Kelas JavaScript bab 16: `try`/`catch` yang
sama, tapi sekarang sekaligus menjadi state.

## 9.2 Kapan membuat custom hook

- Logika ber-state yang sama muncul di dua tempat atau lebih.
- Komponen panjang karena urusan teknis (ambil data, timer, ukuran layar), sehingga aturan tampilannya
  tenggelam.

Jangan membuat custom hook untuk fungsi biasa yang tidak memanggil hook. Itu cukup fungsi biasa, tanpa
awalan `use`.

## 9.3 Menguji custom hook

`renderHook` dari Testing Library menjalankan hook di komponen kecil sementara:

```jsx
const { result, rerender } = renderHook(({ nilai }) => useDebounce(nilai, 300), {
  initialProps: { nilai: "a" },
});
result.current;              // nilai yang dikembalikan hook sekarang
rerender({ nilai: "ab" });   // render ulang dengan argumen baru
```

Perubahan state di luar event (misalnya memanggil fungsi yang dikembalikan hook) dibungkus `act(...)`.

## Kesalahan umum

- Mengira dua komponen yang memakai hook yang sama berbagi state. Untuk berbagi, pakai context (bab 8).
- Nama tanpa `use`, sehingga ESLint tidak memeriksa aturan hook di dalamnya.
- Custom hook yang hanya membungkus satu `useState` tanpa menambah apa pun.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-09-custom-hook/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Dua pemakaian

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Pakai `usePenyimpanan` dua kali di satu komponen dengan kunci berbeda (misalnya nama dan NIM). Buka galeri, isi, lalu refresh. Lalu pakai kunci yang **sama** untuk keduanya: apa yang terjadi setelah refresh? Tulis di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa menjelaskan bahwa yang dibagi adalah logika, bukan state.

### Level 1: useAlih

File: [`latihan/01-use-alih.js`](latihan/01-use-alih.js), [`latihan/01-use-alih.test.jsx`](latihan/01-use-alih.test.jsx)

Export `useAlih(awal = false)` yang mengembalikan array `[nilai, alihkan, atur]`: `alihkan()` membalik nilai, `atur(x)` mengisi langsung. Dua kali `alihkan()` di satu `act` harus kembali ke nilai semula.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: useDebounce

File: [`latihan/02-use-debounce.js`](latihan/02-use-debounce.js), [`latihan/02-use-debounce.test.jsx`](latihan/02-use-debounce.test.jsx)

Export `useDebounce(nilai, ms = 300)` yang mengembalikan `nilai` yang sama, tapi baru berubah setelah `nilai` tidak berubah selama `ms` milidetik. Lalu tulis ulang bab 6 Level 3 di kepalamu: efeknya kini cukup bergantung pada `useDebounce(kata)`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: useAmbil

File: [`latihan/03-use-ambil.js`](latihan/03-use-ambil.js), [`latihan/03-use-ambil.test.jsx`](latihan/03-use-ambil.test.jsx)

Export `useAmbil(ambil, deps)` yang menjalankan `ambil()` (fungsi async) setiap kali isi array `deps` berubah, dan mengembalikan `{ data, memuat, error, ulangi }`. `error` berisi pesan error (teks) atau `null`. `ulangi()` menjalankan `ambil` lagi. Jawaban yang tiba setelah `deps` berubah diabaikan. Inilah hook yang dipakai proyek bab 12 untuk semua pengambilan data.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Custom hook = fungsi `useXxx` yang memanggil hook lain, untuk memakai ulang logika ber-state.
- Setiap pemakaian punya state sendiri.
- Diuji dengan `renderHook`.

Berikutnya: [Bab 10. Menguji komponen](../bab-10-menguji-komponen/materi.md)
