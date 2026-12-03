# Kunci Bab 1. React dan JSX

[Kembali ke materi](materi.md)

## Pemanasan

| Kesalahan | Pesan |
|---|---|
| Nama huruf kecil | Tidak ada error, tapi tidak tampil apa-apa, dan Console memberi peringatan bahwa tag `<pemanasan>` tidak dikenal (kalau dipakai sebagai elemen) |
| Dua elemen di atas | `Adjacent JSX elements must be wrapped in an enclosing tag` |
| `class` | Console: `Invalid DOM property 'class'. Did you mean 'className'?` |

## Level 1

```jsx
export default function KartuBuku() {
  return (
    <article>
      <h2>{buku.judul}</h2>
      <p>
        {buku.penulis} · {buku.tahun}
      </p>
      <p>Kategori: {buku.kategori}</p>
    </article>
  );
}
```

## Level 2

```jsx
export default function Profil() {
  const lulus = mahasiswa.angkatan + 4;
  return (
    <section>
      <h1>{mahasiswa.nama.toUpperCase()}</h1>
      <p>{`Semester ${mahasiswa.semester} · ${mahasiswa.prodi}`}</p>
      <p>{`Lulus tahun ${lulus}`}</p>
      <p>{`Status: ${mahasiswa.aktif ? "aktif" : "cuti"}`}</p>
      <p>{`Keahlian: ${mahasiswa.keahlian.join(", ")}`}</p>
    </section>
  );
}
```

Template string di dalam `{ }` membuat satu teks utuh. Kalau ditulis `<p>Lulus tahun {lulus}</p>`, isinya
tetap terbaca sama di layar, tapi React membuatnya menjadi dua potongan teks.

## Level 3

Ada 9 kesalahan: dua elemen di tingkat atas (`h2` dan `form`), `class` dua kali, `for` dua kali, tiga tag
tidak ditutup (`input`, `input`, `img`), `style` berupa teks, dan komentar HTML.

```jsx
<p style={{ color: "darkred", fontSize: 14 }}>Maksimal 3 buku.</p>
```

`fontSize: 14` (angka) otomatis menjadi `14px`. Untuk satuan lain, tulis sebagai teks: `"1.2rem"`.

Untuk menyalin HTML panjang ke JSX, ada alat seperti transform.tools/html-to-jsx. Tapi kerjakan manual
dulu sampai hafal aturannya.
