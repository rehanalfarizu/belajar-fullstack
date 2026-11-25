# Soal Teori: Context dan Berbagi State

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Prop drilling

Jelaskan apa itu *prop drilling* dengan contoh pohon komponen buatanmu sendiri. Kenapa ini
merepotkan kalau tingkatnya banyak?

## Soal 2: Tiga langkah

Tulis kode lengkap `TemaContext` yang menyediakan `tema` (`"terang"` atau `"gelap"`) dan fungsi
`gantiTema()` yang menukar keduanya, beserta custom hook `useTema()`.

## Soal 3: Lupa Provider

```jsx
function TombolTema() {
  const { tema, gantiTema } = useContext(TemaContext);
  return <button onClick={gantiTema}>{tema}</button>;
}

createRoot(root).render(<TombolTema />);
```

`TemaContext` dibuat dengan `createContext(null)`, dan `TombolTema` tidak berada di dalam
Provider. Apa yang terjadi? Bagaimana custom hook bisa membuat kesalahan ini lebih mudah dikenali?

## Soal 4: Perlu Context atau tidak?

a. Bahasa aplikasi (Indonesia/Inggris) yang dipakai di semua halaman
b. Isi kolom pencarian di halaman produk
c. Data user yang login
d. Status loading untuk satu tombol simpan
e. Jumlah notifikasi yang ditampilkan di navbar dan di halaman notifikasi

## Soal 5: Hilang saat dimuat ulang

Pengguna memilih tema gelap, lalu menekan F5. Tema kembali terang. Kenapa? Perbaiki supaya pilihan
tema bertahan.

## Soal 6: Satu context raksasa

Seorang teman memasukkan user, tema, keranjang, notifikasi, dan isi form ke satu `AppContext`.
Apa akibatnya bagi performa, dan apa sarannya?

## Soal 7: Posisi Provider

```jsx
function App() {
  return (
    <>
      <Navbar />          {/* memakai useAuth() */}
      <AuthProvider>
        <Routes>...</Routes>
      </AuthProvider>
    </>
  );
}
```

Apa yang salah? Perbaiki.
