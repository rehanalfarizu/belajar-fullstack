# Kunci Bab 9. Custom Hook

[Kembali ke materi](materi.md)

## Pemanasan

Dengan kunci yang sama, kedua state menulis ke tempat yang sama di `localStorage`. Saat refresh, keduanya
membaca nilai yang terakhir ditulis. Di layar sebelum refresh, keduanya tetap terpisah: setiap pemakaian
hook punya state sendiri.

## Level 1

```js
export function useAlih(awal = false) {
  const [nilai, setNilai] = useState(awal);
  const alihkan = () => setNilai((n) => !n);
  return [nilai, alihkan, setNilai];
}
```

`setNilai(!nilai)` akan gagal di uji "dua kali di satu act", karena keduanya membaca potret yang sama
(bab 3.2).

## Level 2

```js
useEffect(() => {
  const id = setTimeout(() => setTertunda(nilai), ms);
  return () => clearTimeout(id);
}, [nilai, ms]);
```

Setiap perubahan `nilai` membersihkan timer sebelumnya. Hanya nilai yang bertahan selama `ms` yang sampai
ke `tertunda`.

## Level 3

Lihat [`kunci-kode/03-use-ambil.js`](kunci-kode/03-use-ambil.js). `deps` dari pemanggil disebar ke array
dependensi efek. ESLint tidak bisa memeriksa dependensi yang dinamis, jadi aturannya dimatikan untuk baris itu
dengan komentar. `ambil` sengaja tidak dimasukkan, karena biasanya berupa fungsi panah baru setiap render.
Pemanggil bertanggung jawab memasukkan semua nilai yang dipakai `ambil` ke `deps`.

Bandingkan dengan bab 6 Level 2: logikanya sama persis, tapi sekarang komponen cukup menulis
`const { data, memuat, error, ulangi } = useAmbil(() => api.buku(id), [id]);`.
