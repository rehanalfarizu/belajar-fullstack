# Kunci Bab 10. Menguji Komponen

[Kembali ke materi](materi.md)

## Pemanasan

Pesan gagal Vitest menunjukkan tiga hal: nama uji (`klik mengubah tampilan dan memberi tahu induk`), harapan
vs kenyataan (`expected "spy" to be called with arguments: [ true ]`, `Received: [ false ]`), dan baris uji
yang gagal. Dari ketiganya: yang salah adalah nilai yang dikirim ke `onUbah`.

## Level 1

Lihat [`kunci-kode/01-penghitung.uji.jsx`](kunci-kode/01-penghitung.uji.jsx).

| Uji | Versi yang tertangkap |
|---|---|
| Kurang nonaktif **tepat** di 0 | a (`n < 0`) |
| Tambah nonaktif **tepat** di maks | b (`n > maks`) |
| Atur ulang ke `awal` (bukan 0) | c |
| Awal dari props | d |
| Tambah satu | e (+2) |

Versi a dan b adalah *off-by-one*: hanya tertangkap uji yang memeriksa tepat di batas.

## Level 2

Lihat [`kunci-kode/02-form-masuk.uji.jsx`](kunci-kode/02-form-masuk.uji.jsx). Versi c (sandi terlihat) dan
f (pesan tanpa `role="alert"`) tidak terlihat bedanya di layar bagi kebanyakan orang, tapi merugikan:
sandi terbaca orang di sebelah, dan pengguna pembaca layar tidak tahu ada error. Uji yang berbasis peran
menangkap keduanya.

Menguji keadaan "sedang memproses" memakai Promise yang belum diselesaikan (`new Promise((s) => (selesai = s))`),
lalu diselesaikan secara manual di tengah uji.

## Level 3

Lihat [`kunci-kode/03-daftar.uji.jsx`](kunci-kode/03-daftar.uji.jsx). Versi b (`b.stok && ...`) hanya tertangkap
kalau data uji punya buku berstok 0 **dan** uji memeriksa teks persisnya, karena versi itu menampilkan
"Sapiens0". Data uji yang baik sengaja memuat kasus tepi.
