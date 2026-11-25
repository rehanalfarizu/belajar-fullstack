# useEffect dan Mengambil Data dari API

> Waktu baca: 30 menit. Prasyarat: [state dan event](../01-state-dan-event/teori.md) dan
> [async dan await](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/08-async-dan-await/teori.md).
> Semua perilaku di bawah dicek dengan React 19 dan server API lokal.

## Kenapa ini penting

Bukti lulus Fase 4 di rencanamu berbunyi: halaman React yang mengambil data dari API-mu sendiri
dan menampilkan **empat keadaan** dengan benar: sedang memuat, error, data kosong, dan berhasil.
Topik ini membahas tepat itu, termasuk bug yang biasanya baru ketahuan di production: data dari
permintaan lama menimpa data yang baru.

## Apa itu efek?

Fungsi komponen seharusnya hanya **menghitung tampilan** dari props dan state. Pekerjaan yang
berhubungan dengan dunia luar disebut **efek samping** (*side effect*):

- mengambil data dari API,
- memasang `setInterval` atau `addEventListener` ke `window`,
- mengubah judul tab (`document.title`),
- menyimpan ke `localStorage`.

`useEffect` adalah tempat untuk pekerjaan seperti itu. Isinya dijalankan **setelah** React selesai
menampilkan hasil render ke layar.

```jsx
import { useEffect, useState } from "react";

function Judul({ jumlah }) {
  useEffect(() => {
    document.title = `(${jumlah}) Keranjang`;
  }, [jumlah]);

  return <p>{jumlah} item</p>;
}
```

## Array dependensi: kapan efek dijalankan

| Bentuk | Dijalankan |
|---|---|
| `useEffect(fn, [])` | Sekali, setelah komponen pertama kali tampil |
| `useEffect(fn, [a, b])` | Setelah tampil pertama, lalu setiap kali `a` atau `b` berubah |
| `useEffect(fn)` (tanpa array) | Setelah **setiap** render. Jarang diperlukan |

Isi array dependensi dengan **semua** nilai dari komponen (props, state, fungsi) yang dipakai di
dalam efek. Plugin ESLint `react-hooks` membantu mengingatkan kalau ada yang terlewat.

### Jebakan: render tanpa akhir

```jsx
useEffect(() => {
  setJumlah(jumlah + 1);
}); // tanpa array dependensi
```

Efek mengubah state → render → efek jalan lagi → mengubah state → ... selamanya. Efek yang
memanggil set state harus punya dependensi yang benar, dan biasanya bersyarat.

## Cleanup: membereskan efek

```jsx
useEffect(() => {
  const id = setInterval(() => setDetik((d) => d + 1), 1000);
  return () => clearInterval(id); // cleanup
}, []);
```

Fungsi yang dikembalikan dari efek adalah **cleanup**. React menjalankannya saat komponen hilang
dari layar, dan sebelum efek dijalankan ulang karena dependensinya berubah. Tanpa cleanup, interval
tetap berjalan setelah komponen hilang, dan memanggil set state untuk komponen yang sudah tidak ada.

Analogi: kalau kamu menyalakan keran (efek), kamu harus mematikannya saat pergi (cleanup).

## Mengambil data: pola empat keadaan

```jsx
function DaftarProduk({ url }) {
  const [produk, setProduk] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let dibatalkan = false;

    async function ambil() {
      try {
        setMemuat(true);
        setError(null);
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Gagal memuat (status ${res.status})`);
        const data = await res.json();
        if (!dibatalkan) setProduk(data);
      } catch (e) {
        if (!dibatalkan) setError(e.message);
      } finally {
        if (!dibatalkan) setMemuat(false);
      }
    }

    ambil();
    return () => {
      dibatalkan = true;
    };
  }, [url]);

  if (memuat) return <p>Memuat...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (produk.length === 0) return <p>Belum ada produk.</p>;
  return (
    <ul>
      {produk.map((p) => (
        <li key={p.id}>{p.nama}</li>
      ))}
    </ul>
  );
}
```

Hasil nyata dengan tiga alamat berbeda:

| API menjawab | Yang tampil |
|---|---|
| 200 dengan `[{Kopi}, {Teh}]` | daftar Kopi, Teh |
| 200 dengan `[]` | `Belum ada produk.` |
| 500 | `Gagal memuat (status 500)` |

Hal yang perlu diperhatikan:

- **Fungsi efek tidak boleh `async`.** Efek harus mengembalikan cleanup (atau tidak mengembalikan
  apa-apa), sedangkan fungsi `async` selalu mengembalikan Promise. Buat fungsi `async` di dalamnya,
  lalu panggil.
- **`res.ok` dicek sendiri**, karena `fetch` tidak gagal untuk status 404 atau 500.
- **Empat keadaan ditangani secara eksplisit.** Pengguna tidak pernah melihat halaman kosong tanpa
  penjelasan.

### Kenapa ada `dibatalkan`?

Pengguna mengetik "a", lalu cepat-cepat "ab". Dua permintaan berangkat. Kalau jawaban untuk "a"
datang **lebih lambat** dari jawaban "ab", tanpa pengecekan, hasil lama menimpa hasil baru. Hasil
percobaan nyata:

| Versi | Yang tampil di akhir |
|---|---|
| Dengan cleanup `dibatalkan` | `ab` ✓ |
| Tanpa cleanup | `a` ✗ (hasil lama menimpa) |

Saat `url` berubah, React menjalankan cleanup efek lama (menandai `dibatalkan = true`) sebelum
menjalankan efek baru. Jawaban lama tetap datang, tapi diabaikan. Ini adalah *race condition* versi
frontend. Alternatif yang juga membatalkan permintaannya adalah `AbortController`.

## StrictMode: kenapa efek jalan dua kali?

Proyek Vite membungkus aplikasi dengan `<StrictMode>`. Dalam mode pengembangan, React sengaja
menjalankan efek, cleanup, lalu efek lagi untuk memastikan cleanup-mu benar. Hasil percobaan dengan
`StrictMode`: log `efek jalan` muncul dua kali, dengan `interval dibersihkan` di antaranya. Tanpa
`StrictMode` (dan di build production), efek dengan `[]` hanya jalan sekali.

Jadi kalau kamu melihat dua request di tab Network saat pengembangan, itu bukan bug. Jangan
"memperbaikinya" dengan menghapus `StrictMode`; pastikan saja cleanup-mu benar.

## Kapan **tidak** memakai useEffect

- **Menghitung dari props atau state**: hitung langsung di render.
  `const total = items.reduce(...)`, bukan `useEffect` + `setTotal`.
- **Merespons klik atau submit**: kerjakan di event handler. "Saat tombol simpan diklik, kirim ke
  API" ditulis di `onClick`/`onSubmit`, bukan di efek yang mengawasi state.

Aturan praktis: useEffect untuk menyinkronkan dengan **sistem di luar React**. Kalau tidak ada
sistem luar yang terlibat, kemungkinan besar kamu tidak butuh efek.

## Kesalahan umum

- **`useEffect(async () => ...)`.**
- **Dependensi kurang**, sehingga efek memakai nilai lama; atau **tidak ada array**, sehingga
  render berulang tanpa akhir.
- **Tidak mengecek `res.ok`.**
- **Hanya menangani keadaan "berhasil".**
- **Tanpa cleanup** untuk interval, event listener, dan fetch yang bergantung pada input.
- **Memakai efek untuk data turunan** atau untuk merespons klik.

## Ringkasan

- `useEffect(fn, deps)` untuk efek samping, dijalankan setelah render.
- `[]` sekali; `[a, b]` saat a atau b berubah; tanpa array setiap render.
- Cleanup membereskan efek sebelum dijalankan ulang dan saat komponen hilang.
- Fetch: fungsi async di dalam efek, cek `res.ok`, tangani memuat/error/kosong/berhasil, abaikan
  jawaban lama dengan flag `dibatalkan`.
- StrictMode menjalankan efek dua kali di pengembangan; itu disengaja.

## Lanjut

- Praktikum: [useState dan useEffect](../../../materi-praktikum/02-latihan-hooks/soal/01-useState-useEffect.md).
- Tutorial Minggu 14: [React dengan API](../../../tutorial/02-react-dengan-api.md), disambungkan ke
  API buatanmu sendiri dari Fase 3.
- Topik berikutnya: [useRef, useReducer, dan custom hook](../03-useref-usereducer-dan-custom-hook/teori.md).
