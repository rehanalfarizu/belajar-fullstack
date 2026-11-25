# Soal Teori: Vue Router

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Tulis route-nya

Aplikasi perpustakaan butuh halaman: beranda (`/`), detail anggota (`/anggota/:nim`), riwayat
pinjaman milik sendiri (`/riwayat`, wajib login), login, dan halaman 404. Tulis array `routes`-nya,
dengan lazy loading untuk semua halaman kecuali beranda.

## Soal 2: Tautan

```vue
<a href="/riwayat">Riwayat</a>
```

Apa yang terjadi saat diklik, terutama pada state aplikasi (misalnya isi keranjang di Pinia)?
Perbaiki.

## Soal 3: Params atau query?

a. Nomor anggota pada halaman detail anggota.
b. Urutan daftar buku (judul/terbaru).
c. Halaman ke berapa dari daftar hasil pencarian.
d. Id buku yang sedang dilihat.

## Soal 4: Halaman tidak berubah

```js
// AnggotaDetail.vue
const route = useRoute();
const anggota = ref(null);
onMounted(async () => {
  anggota.value = await ambilAnggota(route.params.nim);
});
```

Dari halaman anggota `2201`, pengguna mengklik tautan ke anggota `2202`. URL berubah, tapi data di
layar tetap anggota `2201`. Kenapa? Perbaiki.

## Soal 5: Tipe params

`route.params.nim === 2202` selalu `false`, padahal URL-nya `/anggota/2202`. Kenapa?

## Soal 6: Guard

Tulis `beforeEach` yang: (a) mengalihkan pengguna yang belum login dari route ber-`meta.butuhLogin`
ke `/login` sambil menyimpan tujuan awalnya, dan (b) mengalihkan pengguna yang sudah login dari
`/login` ke `/`.

## Soal 7: Guard sudah cukup?

"Halaman `/riwayat` sudah dijaga `beforeEach`, jadi endpoint `GET /api/riwayat` tidak perlu dicek
lagi di backend." Benar atau salah? Jelaskan.
