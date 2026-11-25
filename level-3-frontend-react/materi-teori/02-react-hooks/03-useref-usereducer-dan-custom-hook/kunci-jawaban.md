# Kunci Jawaban: useRef, useReducer, dan Custom Hook

Perilaku `useRef`, `useReducer`, dan custom hook sudah dicek dengan React 19 di browser.

---

## Soal 1

a. **State** (ditampilkan)
b. **Ref**
c. **Ref** (dengan atribut `ref`)
d. **State**
e. **Ref** (tidak ditampilkan; tidak perlu render ulang setiap klik)

## Soal 2

Tetap **"Diklik 0 kali"**. `jumlah.current` memang naik menjadi 3, tapi mengubah ref tidak
memicu render ulang, jadi tampilan tidak diperbarui. Angkanya baru terlihat kalau ada render ulang
karena alasan lain. Untuk nilai yang ditampilkan, pakai state.

## Soal 3

```jsx
function FormLogin() {
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  return (
    <form>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" ref={emailRef} />
    </form>
  );
}
```

Fokus dilakukan di efek, karena saat itu elemennya sudah ada di halaman. (HTML juga punya atribut
`autoFocus` untuk kasus sederhana seperti ini.)

## Soal 4

```jsx
function reducerKeranjang(state, action) {
  switch (action.type) {
    case "tambah": {
      const ada = state.find((i) => i.id === action.produk.id);
      if (ada) {
        return state.map((i) =>
          i.id === action.produk.id ? { ...i, jumlah: i.jumlah + 1 } : i,
        );
      }
      return [...state, { ...action.produk, jumlah: 1 }];
    }
    case "kosongkan":
      return [];
    default:
      throw new Error(`Aksi tidak dikenal: ${action.type}`);
  }
}
```

Kurung kurawal di `case "tambah": { ... }` membuat `const ada` hanya berlaku di cabang itu.

## Soal 5

1. **Mengubah state lama** dengan `push`. React menerima array yang sama (alamat sama), menganggap
   tidak ada perubahan, dan tidak menggambar ulang.
2. **Action yang tidak dikenal diam-diam diabaikan.** Salah ketik seperti `"tambha"` tidak
   menimbulkan error, sehingga sulit dilacak. Lebih baik lempar error di `default`.

Versi benar untuk "tambah": `return [...state, action.item];`.

## Soal 6

a. **useState**
b. **useReducer** (banyak nilai yang berubah bersamaan, banyak jenis aksi)
c. **useReducer**

## Soal 7

a. Supaya React dan alat seperti ESLint tahu fungsi itu memakai hook, sehingga aturan hook
   (dipanggil di tingkat atas, tidak di dalam `if`) bisa dicek. Tanpa awalan `use`, pelanggaran
   aturan tidak terdeteksi.

b. **Tidak.** Setiap komponen yang memanggil custom hook mendapat state dan efeknya sendiri. Yang
   dipakai bersama hanya **logikanya**.

c.

```jsx
function useJamSekarang() {
  const [sekarang, setSekarang] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setSekarang(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return sekarang;
}
```

`useState(() => new Date())` memakai fungsi supaya `new Date()` hanya dihitung saat pertama kali.
Menulis `useState(new Date())` juga benar, hanya membuat object `Date` yang tidak terpakai di
setiap render.

## Soal 8

Saat render pertama, `<h1>` belum ada di halaman, jadi `ref.current` masih `null`, dan
`null.offsetWidth` menghasilkan `TypeError`. React baru mengisi `ref.current` setelah elemen
ditampilkan.

Baca di efek (atau di event handler):

```jsx
useEffect(() => {
  console.log(ref.current.offsetWidth);
}, []);
```
