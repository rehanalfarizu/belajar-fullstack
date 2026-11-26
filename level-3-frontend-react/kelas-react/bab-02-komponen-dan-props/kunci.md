# Kunci Bab 2. Komponen dan Props

[Kembali ke materi](materi.md)

## Pemanasan

`"0"` adalah teks. `"0" > 0` membandingkan dengan mengubah teks ke angka, hasilnya `false`, jadi seharusnya
"Habis". Yang menghasilkan "Tersedia: 0" adalah kalau komponennya memeriksa `stok ? ... : ...`: teks `"0"`
bernilai *truthy* (tidak kosong). Inilah sebabnya angka dikirim sebagai `{0}`.

## Level 1

```jsx
export function Lencana({ stok = 0 }) {
  const ada = stok > 0;
  return <span className={`lencana ${ada ? "tersedia" : "habis"}`}>{ada ? `Tersedia (${stok})` : "Habis"}</span>;
}
```

## Level 2

```jsx
export function KartuBuku({ buku, tingkat = 2 }) {
  const Judul = `h${tingkat}`;
  return (
    <article>
      <Judul>{buku.judul}</Judul>
      ...
```

Tag dinamis: variabel berhuruf besar yang berisi teks nama tag (`"h3"`) bisa dipakai sebagai tag JSX.
Heading yang tingkatnya bisa diatur membuat komponen yang sama dipakai di halaman yang berbeda tanpa merusak
urutan heading (Kelas HTML bab 3).

Mengirim satu objek `buku={...}` lebih ringkas daripada `judul=... penulis=... tahun=...` saat datanya memang
sudah berbentuk objek (dari API). Sebaliknya, komponen yang hanya butuh satu dua nilai lebih jelas dengan
props terpisah, seperti `Lencana`.

## Level 3

```jsx
{samping && <aside>{samping}</aside>}
```

`&&`: kalau `samping` *falsy* (`undefined`), hasilnya `undefined` dan React tidak merender apa pun. Bab 4
membahas jebakannya. Props bisa berisi JSX (`samping={jamBuka}`), bukan hanya `children`. Pola ini disebut
*slot*.

`<header>` di dalam halaman punya peran `banner`, `<aside>` peran `complementary`, `<footer>` peran
`contentinfo`. Uji memakai nama peran itu, sama seperti pembaca layar.
