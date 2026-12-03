# Kunci Bab 11. Performa dan Keamanan di Frontend

[Kembali ke materi](materi.md)

## Level 1

```jsx
function aman(url) {
  return /^https?:\/\//i.test(url ?? "");
}
```

Yang diperiksa adalah **daftar yang diizinkan** (`http`, `https`), bukan daftar yang dilarang. Daftar larangan
(`!url.startsWith("javascript:")`) mudah dilewati dengan spasi di depan, huruf besar, atau protokol lain seperti
`data:`. `rel="noopener noreferrer"` mencegah halaman yang dibuka mengakses halamanmu lewat `window.opener`.

## Level 2

```jsx
const skor = useMemo(() => hitung(buku), [hitung, buku]);
const segarkan = useCallback(() => onSegarkan(), [onSegarkan]);
```

`useMemo` dan `useCallback` hanya bermanfaat kalau dependensinya stabil. Di uji, `buku` adalah array yang
sama antar ketikan, jadi `hitung` tidak dipanggil ulang. Kalau induk menulis `<Ringkasan buku={[1, 2, 3]} />`
langsung di JSX, setiap render membuat array baru dan memo tidak berguna.

## Level 3

Lihat [`kunci-kode/03-penangkap.jsx`](kunci-kode/03-penangkap.jsx). `getDerivedStateFromError` menyimpan error
supaya render berikutnya menampilkan cadangan. `componentDidCatch` tempat mencatat error ke layanan log
(Kelas Expert). Bagian lain halaman tetap tampil: error boundary dipasang di sekitar bagian yang boleh gagal
sendiri, bukan hanya satu di paling atas.
