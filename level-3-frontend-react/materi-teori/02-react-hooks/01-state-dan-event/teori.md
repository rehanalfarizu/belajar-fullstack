# State dan Event: Membuat Tampilan Berubah

> Waktu baca: 30 menit. Prasyarat: [komponen, JSX, dan props](../../01-react-dan-jsx/01-komponen-jsx-dan-props/teori.md).
> Semua perilaku di bawah dicek dengan React 19 di browser, dengan klik sungguhan.

## Kenapa ini penting

Props membuat komponen menampilkan data. **State** membuat komponen bisa **berubah** saat
pengguna berinteraksi: angka di keranjang bertambah, menu terbuka, isian form terketik, daftar
bertambah. Hampir semua bug React pemula berasal dari salah paham tentang state, jadi topik ini
pantas dibaca pelan-pelan.

## Variabel biasa tidak cukup

```jsx
function Penghitung() {
  let jumlah = 0;
  return (
    <>
      <p>{jumlah}</p>
      <button onClick={() => { jumlah++; console.log(jumlah); }}>+1</button>
    </>
  );
}
```

Console menampilkan 1, 2, 3, ..., tapi layar tetap **0**. Dua alasan:

1. Mengubah variabel biasa tidak memberi tahu React bahwa tampilan perlu digambar ulang.
2. Kalaupun komponen digambar ulang, fungsi `Penghitung` dijalankan dari awal, dan
   `let jumlah = 0` mengembalikannya ke 0.

## `useState`: ingatan milik komponen

```jsx
import { useState } from "react";

function Penghitung() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <>
      <p>Jumlah: {jumlah}</p>
      <button onClick={() => setJumlah(jumlah + 1)}>+1</button>
    </>
  );
}
```

- `useState(0)` membuat satu "kotak ingatan" dengan nilai awal 0.
- Hasilnya array dua isi, dibongkar dengan destructuring: **nilai sekarang** dan **fungsi untuk
  mengganti** nilainya.
- Memanggil `setJumlah(...)` melakukan dua hal: menyimpan nilai baru, lalu **meminta React
  menggambar ulang** komponen. Saat digambar ulang, `useState` mengembalikan nilai terbaru.

Ini persis pola "data → render" di topik DOM, tapi React yang memanggil render untukmu.

### Aturan hook

`useState` dan fungsi lain yang diawali `use` disebut **hook**. Aturannya:

- Panggil hanya di **tingkat atas** komponen, bukan di dalam `if`, perulangan, atau fungsi lain.
- Panggil hanya di komponen React atau di custom hook.

React mengenali setiap state dari **urutan** pemanggilannya, jadi urutan itu harus selalu sama.

## State adalah foto, bukan variabel hidup

Ini bagian yang paling sering menjebak.

```jsx
<button
  onClick={() => {
    setJumlah(jumlah + 1);
    setJumlah(jumlah + 1);
    setJumlah(jumlah + 1);
  }}
>
  +3?
</button>
```

Kalau `jumlah` sedang 1, hasilnya **2**, bukan 4. Di dalam satu render, `jumlah` adalah **foto**
nilainya saat render itu terjadi. Ketiga baris sama-sama menghitung `1 + 1`.

Hal yang sama terjadi di sini:

```jsx
setJumlah(jumlah + 1);
console.log(jumlah); // masih nilai LAMA
```

`setJumlah` tidak mengubah variabel `jumlah` yang sedang kamu pegang. Nilai baru baru terlihat di
render **berikutnya**.

Kalau nilai baru bergantung pada nilai sebelumnya, kirim **fungsi**:

```jsx
setJumlah((sebelumnya) => sebelumnya + 1);
setJumlah((sebelumnya) => sebelumnya + 1);
setJumlah((sebelumnya) => sebelumnya + 1);
// bertambah 3
```

React menjalankan fungsi-fungsi itu berurutan, masing-masing menerima hasil yang sebelumnya.

## Array dan object di state: buat yang baru

```jsx
const [items, setItems] = useState(["Kopi"]);

// ❌ mengubah array lama
items.push("Roti");
setItems(items); // tampilan TIDAK berubah

// ✅ membuat array baru
setItems([...items, "Teh"]);
```

React membandingkan state lama dan baru dengan **alamat**-nya (ingat "salinan vs rujukan"). Array
yang di-`push` masih alamat yang sama, jadi React menganggap tidak ada perubahan dan tidak
menggambar ulang. Lebih buruk lagi, isinya diam-diam sudah berubah: saat percobaan di atas,
setelah tombol "Teh" ditekan, "Roti" yang tadi di-`push` ikut muncul.

Pola dari [CRUD daftar objek](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/05-crud-daftar-objek/teori.md)
dipakai di sini apa adanya:

| Operasi | Cara di state |
|---|---|
| Tambah | `setItems([...items, baru])` |
| Hapus | `setItems(items.filter((x) => x.id !== id))` |
| Ubah satu | `setItems(items.map((x) => (x.id === id ? { ...x, selesai: true } : x)))` |
| Ubah object | `setProfil({ ...profil, kota: "Solo" })` |

Hati-hati dengan object: `setProfil({ kota: "Solo" })` **mengganti** seluruh object, sehingga
`nama` hilang. Spread dulu isinya.

## Event

```jsx
function TombolHapus({ id, onHapus }) {
  return <button onClick={() => onHapus(id)}>Hapus</button>;
}
```

- Event ditulis *camelCase*: `onClick`, `onChange`, `onSubmit`, `onKeyDown`.
- Isinya **fungsi**, bukan hasil memanggil fungsi.

```jsx
<button onClick={setTerbuka(true)}>Buka</button>        // ❌
<button onClick={() => setTerbuka(true)}>Buka</button>  // ✅
```

Versi pertama memanggil `setTerbuka(true)` **saat render**. Itu memicu render lagi, yang memanggil
`setTerbuka` lagi, dan seterusnya. React menghentikannya dengan error
`Too many re-renders. React limits the number of renders to prevent an infinite loop.`

## Di mana state disimpan?

Aturan dasarnya: simpan state di komponen **terendah** yang masih mencakup semua komponen yang
membutuhkannya.

```text
App
├── FormTambah     ← perlu menambah tugas
└── DaftarTugas    ← perlu menampilkan tugas
```

Karena keduanya membutuhkan daftar tugas, state disimpan di `App`, lalu dikirim lewat props:

```jsx
function App() {
  const [tugas, setTugas] = useState([]);

  function tambah(judul) {
    setTugas((t) => [...t, { id: Date.now(), judul, selesai: false }]);
  }

  return (
    <>
      <FormTambah onTambah={tambah} />
      <DaftarTugas tugas={tugas} />
    </>
  );
}
```

Ini disebut **mengangkat state** (*lifting state up*). Data mengalir **turun** lewat props;
perubahan mengalir **naik** lewat fungsi yang dikirim sebagai props (`onTambah`).

### Jangan simpan yang bisa dihitung

```jsx
const [tugas, setTugas] = useState([]);
const jumlahSelesai = tugas.filter((t) => t.selesai).length; // dihitung, bukan state
```

Kalau `jumlahSelesai` disimpan sebagai state terpisah, kamu harus ingat memperbaruinya setiap kali
`tugas` berubah, dan cepat atau lambat keduanya tidak sinkron.

## Kesalahan umum

- **Variabel biasa** untuk data yang berubah.
- **Mengharapkan state langsung berubah** setelah `setX`.
- **`setX(x + 1)` berkali-kali** dalam satu event; pakai versi fungsi.
- **`push`, `splice`, atau mengubah properti object** lalu memanggil `setX` dengan object yang sama.
- **`onClick={fungsi()}`** alih-alih `onClick={() => fungsi()}`.
- **Hook di dalam `if`.**
- **Menyimpan data turunan sebagai state.**

## Ringkasan

- `const [nilai, setNilai] = useState(awal)`; `setNilai` menyimpan dan memicu render ulang.
- State adalah foto per render; nilai baru terlihat di render berikutnya.
- Bergantung pada nilai sebelumnya: `setNilai((s) => ...)`.
- Array/object: selalu buat yang baru (`...`, `map`, `filter`).
- Event diisi fungsi. State disimpan di komponen terendah yang mencakup semua pemakainya.

## Lanjut

- Praktikum: [useState dan useEffect (latihan React 06)](../../../materi-praktikum/01-latihan-react/soal/06-useState-dan-useEffect.md)
  dan [useState dan useEffect (latihan hooks 01)](../../../materi-praktikum/02-latihan-hooks/soal/01-useState-useEffect.md).
- Topik berikutnya: [useEffect dan mengambil data](../02-useeffect-dan-mengambil-data/teori.md).
