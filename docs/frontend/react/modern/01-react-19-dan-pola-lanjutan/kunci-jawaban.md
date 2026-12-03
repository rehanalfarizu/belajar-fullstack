# Kunci Jawaban: React Modern

`ref` sebagai prop, `useActionState`, `useOptimistic` (berhasil dan gagal), `use` + `Suspense`,
error boundary, portal, dan `lazy` dicoba di Chromium dengan React 19. Pemisahan file `lazy` dicek
dengan `vite build`.

---

## Soal 1

```jsx
async function daftar(stateLama, formData) {
  const nama = formData.get("nama")?.toString().trim();
  if (!nama) return { error: "Nama wajib diisi" };
  const res = await fetch("/api/anggota", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nama }),
  });
  if (!res.ok) return { error: "Gagal mendaftar" };
  return { error: null, sukses: true };
}

function FormAnggota() {
  const [state, aksi, sedangProses] = useActionState(daftar, { error: null });
  return (
    <form action={aksi}>
      <input name="nama" />
      <button disabled={sedangProses}>{sedangProses ? "Mendaftar..." : "Daftar"}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

Yang tidak perlu lagi: `nama` (dibaca dari `FormData`), `mengirim` (diganti `sedangProses`), dan
`error` (bagian dari state hasil aksi), serta `e.preventDefault()`. Kode lama juga tidak menangani
server mati, sehingga `mengirim` bisa tertahan `true` selamanya. (Tambahkan `try/catch` di aksi
untuk itu.)

## Soal 2

a. Aksinya hampir selalu berhasil, dan pengguna ingin melihat hasilnya langsung. Menunggu server
   membuat tombol terasa lambat.
b. Nilai optimis hanya berlaku selama aksi berjalan. Setelah aksi selesai tanpa mengubah state asli,
   tampilan kembali seperti sebelum diklik. Dalam percobaan, komentar yang ditolak server hilang
   sendiri.
c. Pesan singkat bahwa aksi gagal (misalnya "Gagal menyukai, coba lagi"), supaya pengguna tidak
   bingung kenapa tampilannya berubah kembali.

## Soal 3

Error saat render yang tidak ditangkap membuat React melepas seluruh pohon komponen. Dalam percobaan,
isi `#root` menjadi kosong. Perbaikan: bungkus widget dengan error boundary, sehingga hanya widget
itu yang diganti pesan cadangan dan bagian lain halaman tetap tampil. Perbaiki juga penyebabnya:
periksa data sebelum dipakai, dan catat error di `componentDidCatch`.

## Soal 4

**Tidak.** Error boundary hanya menangkap error saat render, di lifecycle, dan di constructor
komponen anaknya. Error di event handler (dan di kode async seperti `fetch`) ditangani dengan
`try/catch`, lalu disimpan ke state untuk ditampilkan:

```jsx
async function hapus() {
  try {
    await hapusUlasan(id);
  } catch {
    setPesan("Gagal menghapus, coba lagi");
  }
}
```

## Soal 5

Pakai portal: `createPortal(<div role="dialog">...</div>, document.body)`. Elemen modal ditaruh
langsung di `body`, sehingga tidak terpotong oleh `overflow` kartu. Secara logika React, modal tetap
anak komponen kartu, jadi props dan fungsi dari kartu (misalnya `onKonfirmasi`) tetap bisa dipanggil
seperti biasa.

## Soal 6

```jsx
const HalamanAdmin = lazy(() => import("./HalamanAdmin.jsx"));

<Route
  path="/admin"
  element={
    <Suspense fallback={<p>Memuat halaman admin...</p>}>
      <HalamanAdmin />
    </Suspense>
  }
/>
```

Hasil build memisahkan `HalamanAdmin` beserta library grafiknya ke file JavaScript tersendiri. File
utama menjadi lebih kecil, dan file admin hanya diunduh saat seseorang membuka `/admin`.

## Soal 7

`fetch` dipanggil di dalam render, sehingga setiap render membuat **promise baru**. Saat promise
selesai dan komponen dirender ulang, promise baru dibuat lagi, dan React menunggu lagi. Promise untuk
`use` harus dibuat di luar render dan di-cache (misalnya oleh parent, loader router, atau library
seperti TanStack Query).
