# React Modern: Actions, Optimistic UI, Suspense, dan Pola Lanjutan

> Waktu baca: 25 menit. Prasyarat: semua [teori React](../../../../level-3-frontend-react/materi-teori/00-mulai-di-sini.md)
> dan [alur login fullstack](../../../../level-4-fullstack-integrasi/materi-teori/03-auth-fullstack/01-alur-login-fullstack/teori.md).
> Semua contoh dijalankan di Chromium dengan React 19.

## Kenapa ini penting

Di Level 3 kamu menulis form dengan `useState` untuk setiap isian, status `mengirim`, dan
`try/catch`. React 19 menambah alat yang membuat pola umum itu lebih pendek, dan banyak kode
perusahaan sudah memakainya. Topik ini juga membahas pola yang sering ditanyakan di interview
frontend menengah: error boundary, portal, code splitting, dan compound component.

## Analogi: restoran dengan sistem pesanan

Dulu pelayan mencatat sendiri status setiap pesanan ("sedang dimasak", "gagal, bahan habis"). Sistem
baru melakukannya otomatis: pesanan masuk, statusnya tampil di layar dapur, dan kalau gagal, pelayan
langsung diberi tahu. Pelayan cukup fokus menerima pesanan. Actions di React 19 adalah sistem pesanan
itu.

## 1. `ref` sebagai prop biasa

```jsx
function InputJudul({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}

const ref = useRef(null);
<InputJudul ref={ref} name="judul" />;
// ref.current.focus() bekerja
```

Di React 19, komponen fungsi bisa menerima `ref` sebagai prop. Sebelumnya harus dibungkus
`forwardRef`. Dalam percobaan, `ref.current.focus()` benar-benar memindahkan fokus ke input. Kamu
masih akan menemukan `forwardRef` di banyak kode (dan soal praktikum `04-forward-ref`), jadi kenali
keduanya.

## 2. Actions dan `useActionState`

```jsx
async function simpanBuku(stateLama, formData) {
  const judul = formData.get("judul")?.toString().trim();
  if (!judul) return { error: "Judul wajib diisi", tersimpan: stateLama.tersimpan };

  const res = await fetch("/api/buku", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ judul }),
  });
  if (!res.ok) return { error: "Gagal menyimpan", tersimpan: stateLama.tersimpan };
  return { error: null, tersimpan: [...stateLama.tersimpan, judul] };
}

function FormBuku() {
  const [state, aksi, sedangProses] = useActionState(simpanBuku, { error: null, tersimpan: [] });

  return (
    <form action={aksi}>
      <input name="judul" />
      <button disabled={sedangProses}>{sedangProses ? "Menyimpan..." : "Simpan"}</button>
      {state.error && <p role="alert">{state.error}</p>}
      <ul>{state.tersimpan.map((t) => <li key={t}>{t}</li>)}</ul>
    </form>
  );
}
```

- `<form action={fungsi}>`: React memanggil fungsi dengan `FormData` saat form dikirim. Tidak perlu
  `e.preventDefault()` dan tidak perlu `useState` per isian.
- `useActionState` memberi tiga hal: state hasil aksi terakhir, fungsi aksi untuk form, dan status
  `sedangProses`.

Hasil percobaan: kirim kosong → "Judul wajib diisi". Isi "Laskar Pelangi" → tombol langsung menjadi
"Menyimpan..." dan nonaktif, lalu judul masuk daftar. Setelah aksi selesai, isian form
**dikosongkan otomatis**.

Validasi di sini tetap hanya untuk kenyamanan. Backend tetap memeriksa semuanya.

## 3. Optimistic UI dengan `useOptimistic`

Untuk aksi yang hampir selalu berhasil (suka, komentar), tampilkan hasilnya **sebelum** server
menjawab, supaya aplikasi terasa instan:

```jsx
function Komentar() {
  const [daftar, setDaftar] = useState(["Bagus"]);
  const [tampil, tambahOptimis] = useOptimistic(daftar, (s, baru) => [...s, `${baru} (mengirim...)`]);

  async function kirim(formData) {
    const teks = formData.get("teks");
    tambahOptimis(teks);
    const res = await fetch("/api/komentar", { method: "POST", /* ... */ });
    if (res.ok) setDaftar((d) => [...d, teks]);
  }

  return (
    <form action={kirim}>
      <input name="teks" /><button>Kirim</button>
      <ul>{tampil.map((k, i) => <li key={i}>{k}</li>)}</ul>
    </form>
  );
}
```

Hasil percobaan:

| Keadaan | Saat mengirim | Setelah server menjawab |
|---|---|---|
| Server menerima "Mantap" | `Bagus`, `Mantap (mengirim...)` | `Bagus`, `Mantap` |
| Server menolak "gagal" | `... gagal (mengirim...)` | Komentar "gagal" **hilang** sendiri |

Nilai optimis hanya berlaku selama aksi berjalan. Kalau aksi selesai tanpa mengubah state asli,
tampilan kembali ke state asli. Sebaiknya tampilkan juga pesan bahwa pengiriman gagal.

## 4. Suspense dan `use`

```jsx
const janjiProduk = fetch("/api/produk").then((r) => r.json()); // dibuat di luar komponen

function DaftarProduk() {
  const produk = use(janjiProduk); // "menunggu" sampai promise selesai
  return <ul>{produk.map((p) => <li key={p.id}>{p.nama}</li>)}</ul>;
}

<Suspense fallback={<p>Memuat produk...</p>}>
  <DaftarProduk />
</Suspense>
```

Selama promise belum selesai, React menampilkan `fallback`. Promise harus dibuat **di luar**
render (atau oleh library/framework yang meng-cache-nya). Membuat `fetch` baru di dalam komponen yang
memakai `use` membuat promise baru setiap render. Dalam praktik, pengambilan data biasanya diurus
library seperti TanStack Query atau framework seperti Next.js.

### Code splitting dengan `lazy`

```jsx
const LaporanAdmin = lazy(() => import("./LaporanAdmin.jsx"));

{admin && (
  <Suspense fallback={<p>Memuat...</p>}>
    <LaporanAdmin />
  </Suspense>
)}
```

Percobaan dengan `vite build`: `LaporanAdmin` (berisi data besar) dipisah ke file tersendiri
`LaporanAdmin-....js` (sekitar 213 kB), dan hanya diunduh saat pengguna membuka laporan. Pengguna
yang tidak pernah membuka laporan tidak pernah mengunduhnya.

## 5. Error boundary

Hasil percobaan **tanpa** error boundary: satu komponen yang melempar error saat render membuat isi
`#root` menjadi kosong. Seluruh aplikasi hilang.

```jsx
class PenangkapError extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { kirimKeLayananLog(error, info); }
  render() {
    return this.state.error ? <p>Bagian ini gagal dimuat.</p> : this.props.children;
  }
}

<PenangkapError>
  <WidgetRekomendasi />
</PenangkapError>
```

Dengan error boundary, hanya bagian itu yang diganti pesan, dan bagian lain aplikasi tetap berjalan
(terbukti di percobaan). Error boundary masih harus ditulis sebagai class (atau memakai library
`react-error-boundary`). Ia menangkap error saat **render**, bukan error di event handler atau kode
async. Itu tetap ditangani dengan `try/catch`.

## 6. Portal

```jsx
function Modal({ children }) {
  return createPortal(<div role="dialog" aria-modal="true">{children}</div>, document.body);
}
```

Modal yang dirender di dalam elemen dengan `overflow: hidden` atau `z-index` rendah bisa terpotong.
Portal menaruh elemennya langsung di `document.body` (dalam percobaan, parent elemen modal adalah
`BODY`), sementara secara logika React ia tetap anak komponen yang memanggilnya: props, state, dan
event tetap mengalir seperti biasa.

## 7. Compound component

Pola untuk komponen yang terdiri dari beberapa bagian yang bekerja sama, seperti `<select>` dan
`<option>`:

```jsx
<Tabs defaultValue="info">
  <Tabs.Daftar>
    <Tabs.Pemicu value="info">Info</Tabs.Pemicu>
    <Tabs.Pemicu value="ulasan">Ulasan</Tabs.Pemicu>
  </Tabs.Daftar>
  <Tabs.Isi value="info">...</Tabs.Isi>
  <Tabs.Isi value="ulasan">...</Tabs.Isi>
</Tabs>
```

`Tabs` menyimpan tab aktif dalam context, dan bagian-bagiannya membaca context itu. Pemakai bebas
menyusun tata letak tanpa puluhan props. Banyak library UI (misalnya Radix) memakai pola ini.

## 8. React Compiler (sekilas)

React Compiler adalah alat build yang otomatis menambahkan memoisasi, sehingga `useMemo`,
`useCallback`, dan `memo` manual semakin jarang dibutuhkan. Prinsip dari Level 3 tetap berlaku: ukur
dengan Profiler sebelum mengoptimasi, dan tulis komponen yang murni (tidak mengubah props atau
variabel luar saat render), karena compiler mengandalkan aturan itu.

## Kesalahan umum

- Memakai `useOptimistic` tanpa memberi tahu pengguna saat aksi gagal.
- Membuat promise di dalam komponen yang memakai `use`.
- Mengira error boundary menangkap error di `onClick` atau `fetch`.
- Satu error boundary untuk seluruh aplikasi saja. Pasang juga di sekitar bagian yang berisiko,
  supaya kegagalan tetap lokal.
- Memecah kode sampai terlalu kecil, sehingga banyak request kecil yang malah memperlambat.

## Ringkasan

- React 19: `ref` sebagai prop, `<form action>`, `useActionState`, `useOptimistic`, dan `use`.
- Actions mengurus status proses dan hasil. Form dikosongkan setelah aksi selesai.
- Optimistic UI tampil instan dan kembali sendiri saat aksi tidak mengubah state asli.
- `lazy` + `Suspense` memisahkan kode yang jarang dipakai ke file sendiri.
- Error boundary mencegah satu komponen rusak menghapus seluruh aplikasi.
- Portal untuk modal dan tooltip. Compound component untuk komponen berbagian.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [01-latihan-advanced-react](../../../materi-praktikum/01-latihan-advanced-react/TUGAS.md) soal 01–05.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [mengukur dan mempercepat web](../../01-performance-optimization/01-mengukur-dan-mempercepat-web/teori.md).
