# Kunci Jawaban: Vue Router

Params, query, `beforeEach` dengan `redirect`, route catch-all, dan pemakaian ulang komponen saat
params berubah sudah dicoba di Chromium dengan Vue 3.5 dan Vue Router 5.5.

---

## Soal 1

```js
import Beranda from "@/views/Beranda.vue";

const routes = [
  { path: "/", name: "beranda", component: Beranda },
  { path: "/anggota/:nim", name: "anggota-detail", component: () => import("@/views/AnggotaDetail.vue") },
  { path: "/riwayat", name: "riwayat", component: () => import("@/views/Riwayat.vue"), meta: { butuhLogin: true } },
  { path: "/login", name: "login", component: () => import("@/views/Login.vue") },
  { path: "/:pathMatch(.*)*", name: "tidak-ditemukan", component: () => import("@/views/TidakDitemukan.vue") },
];
```

## Soal 2

Browser memuat ulang seluruh aplikasi dari server. Semua state di memori (Pinia, `ref`) hilang, dan
aplikasi dimulai dari awal, sehingga terasa lambat. Perbaikan:

```vue
<RouterLink to="/riwayat">Riwayat</RouterLink>
<!-- atau -->
<RouterLink :to="{ name: 'riwayat' }">Riwayat</RouterLink>
```

## Soal 3

a. Params (`/anggota/:nim`) · b. Query (`?urut=judul`) · c. Query (`?halaman=2`) · d. Params
(`/buku/:id`)

## Soal 4

Vue Router memakai ulang komponen `AnggotaDetail` karena route-nya sama, hanya params yang berubah.
`onMounted` tidak dijalankan lagi, sehingga data tidak diambil ulang.

```js
watch(
  () => route.params.nim,
  async (nim) => {
    anggota.value = await ambilAnggota(nim);
  },
  { immediate: true },
);
```

`immediate: true` menggantikan `onMounted` untuk pengambilan pertama.

## Soal 5

Params selalu berupa **teks**: `"2202"`. `"2202" === 2202` bernilai `false`. Bandingkan dengan teks,
atau ubah dulu: `Number(route.params.nim) === 2202`.

## Soal 6

```js
router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.butuhLogin && !auth.sudahLogin) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
  if (to.name === "login" && auth.sudahLogin) {
    return { name: "beranda" };
  }
});
```

Setelah login berhasil, arahkan dengan `router.push(route.query.redirect ?? "/")`. Sebaiknya
pastikan `redirect` diawali `/` (alamat internal) supaya tidak bisa dipakai untuk mengalihkan
pengguna ke situs lain.

## Soal 7

**Salah.** Guard hanya berjalan di browser dan hanya mengatur halaman mana yang ditampilkan. Siapa
pun bisa memanggil `GET /api/riwayat` langsung dengan curl atau Postman. Backend tetap wajib
memeriksa login (middleware `auth`) dan hanya mengembalikan riwayat milik pengguna itu sendiri.
