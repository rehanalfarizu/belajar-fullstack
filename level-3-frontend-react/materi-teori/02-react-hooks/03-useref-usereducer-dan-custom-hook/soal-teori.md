# Soal Teori: useRef, useReducer, dan Custom Hook

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: State atau ref?

a. Teks yang sedang diketik di kolom pencarian (ditampilkan)
b. ID dari `setInterval` supaya bisa dihentikan nanti
c. Elemen `<input>` yang ingin difokuskan saat halaman terbuka
d. Jumlah item di keranjang (ditampilkan di navbar)
e. Berapa kali tombol diklik, hanya untuk dikirim ke analitik saat halaman ditutup

## Soal 2: Tebak tampilan

```jsx
function Klik() {
  const jumlah = useRef(0);
  return (
    <button onClick={() => { jumlah.current += 1; }}>
      Diklik {jumlah.current} kali
    </button>
  );
}
```

Tombol diklik tiga kali. Apa tulisan di tombol? Kenapa?

## Soal 3: Fokus

Tulis komponen `FormLogin` yang langsung memfokuskan kolom email saat komponen pertama kali tampil.

## Soal 4: Reducer

Lengkapi reducer keranjang sederhana untuk action `"tambah"` (menambah `jumlah` produk yang sudah
ada, atau menambah produk baru dengan `jumlah: 1`) dan `"kosongkan"`.

```jsx
function reducerKeranjang(state, action) {
  switch (action.type) {
    case "tambah":
      // action.produk = { id, nama, harga }
    case "kosongkan":
    default:
  }
}
```

## Soal 5: Reducer yang tidak murni

```jsx
function reducer(state, action) {
  if (action.type === "tambah") {
    state.push(action.item);
    return state;
  }
  return state;
}
```

Apa dua masalah reducer ini?

## Soal 6: useState atau useReducer?

a. Status buka/tutup sebuah modal
b. Form checkout multi-langkah dengan 10 isian, tombol kembali/lanjut, dan validasi per langkah
c. Daftar tugas dengan aksi tambah, ubah judul, tandai selesai, hapus, dan hapus semua yang selesai

## Soal 7: Custom hook

a. Kenapa nama custom hook harus diawali `use`?
b. Dua komponen memanggil `useLebarLayar()`. Apakah mereka berbagi satu state `lebar`?
c. Tulis custom hook `useJamSekarang()` yang mengembalikan waktu sekarang (`new Date()`) dan
   diperbarui setiap detik. Jangan lupa cleanup.

## Soal 8: ref saat render

```jsx
function Judul() {
  const ref = useRef(null);
  console.log(ref.current.offsetWidth);
  return <h1 ref={ref}>Halo</h1>;
}
```

Kenapa kode ini error saat pertama kali tampil? Di mana sebaiknya `offsetWidth` dibaca?
