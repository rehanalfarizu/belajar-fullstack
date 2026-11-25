# Vue Router: Halaman, Parameter, dan Penjaga Rute

> Waktu baca: 20 menit. Prasyarat: [lifecycle dan composable](../../04-lifecycle-dan-composable/01-lifecycle-dan-composable/teori.md).
> Contoh diuji dengan Vue Router 5.5. Semua API yang dipakai di sini (`createRouter`,
> `createWebHistory`, `beforeEach`, `useRoute`) sama dengan Vue Router 4.

## Kenapa ini penting

Aplikasi Vue adalah SPA (*Single Page Application*): hanya ada satu file HTML, dan Vue mengganti isi
halaman tanpa memuat ulang. Tanpa router, tombol Back tidak bekerja, URL tidak bisa dibagikan, dan
refresh selalu kembali ke halaman awal. Vue Router membuat URL dan tampilan selalu sejalan.

## Analogi: denah mal dengan papan petunjuk

Mal (aplikasi) hanya punya satu pintu masuk, tapi di dalamnya ada banyak toko (halaman). Papan
petunjuk (router) membaca alamat yang kamu tuju dan mengantarmu ke toko yang tepat. Beberapa ruangan
punya satpam (*guard*) yang meminta kartu sebelum kamu boleh masuk.

## 1. Setup dasar

```js
// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import Beranda from "@/views/Beranda.vue";

const routes = [
  { path: "/", name: "beranda", component: Beranda },
  { path: "/buku/:id", name: "buku-detail", component: () => import("@/views/BukuDetail.vue") },
  { path: "/rak-saya", name: "rak-saya", component: () => import("@/views/RakSaya.vue"), meta: { butuhLogin: true } },
  { path: "/login", name: "login", component: () => import("@/views/Login.vue") },
  { path: "/:pathMatch(.*)*", name: "tidak-ditemukan", component: () => import("@/views/TidakDitemukan.vue") },
];

export const router = createRouter({ history: createWebHistory(), routes });
```

```js
// src/main.js
app.use(router);
```

```vue
<!-- App.vue -->
<nav>
  <RouterLink to="/">Beranda</RouterLink>
  <RouterLink :to="{ name: 'rak-saya' }">Rak Saya</RouterLink>
</nav>
<RouterView />
```

- `<RouterView />` adalah tempat halaman aktif ditampilkan.
- `<RouterLink>` membuat tautan yang berpindah halaman **tanpa** memuat ulang. Jangan memakai
  `<a href>` biasa untuk tautan internal, karena seluruh aplikasi akan dimuat ulang dan state hilang.
- `component: () => import(...)` adalah **lazy loading**: kode halaman itu baru diunduh saat
  dibuka, sehingga unduhan awal lebih kecil.
- Route `/:pathMatch(.*)*` menangkap semua URL yang tidak cocok. Dalam percobaan,
  `/tidak/ada/sama/sekali` menampilkan "Halaman tidak ditemukan". Vue Router memilih route yang
  paling spesifik, bukan yang paling atas: walaupun route ini sengaja ditaruh pertama, `/buku/12`
  tetap membuka halaman detail. Menaruhnya di akhir tetap memudahkan dibaca.

## 2. Parameter dan query

```vue
<!-- BukuDetail.vue -->
<script setup>
import { useRoute } from "vue-router";
const route = useRoute();
</script>

<template>
  <h1>Buku {{ route.params.id }}, halaman ulasan {{ route.query.halaman ?? 1 }}</h1>
</template>
```

Dalam percobaan, `/buku/12?halaman=3` menampilkan "Buku 12 ... 3".

| | Contoh | Untuk |
|---|---|---|
| Params | `/buku/12` → `route.params.id` = `"12"` | Identitas halaman (wajib) |
| Query | `?halaman=3&urut=judul` → `route.query.halaman` = `"3"` | Pilihan tampilan (opsional): filter, urutan, halaman |

Keduanya selalu **teks**. Ubah dengan `Number(route.params.id)` kalau butuh angka.

Simpan filter dan halaman di query, bukan hanya di `ref`. Dengan begitu, URL
`/katalog?kategori=novel&halaman=2` bisa dibagikan atau di-bookmark, dan tombol Back kembali ke
filter sebelumnya.

### Jebakan: komponen yang sama dipakai ulang

Dari `/buku/12` ke `/buku/13`, Vue Router memakai ulang komponen `BukuDetail`, sehingga
`onMounted` **tidak** dijalankan lagi. Dalam percobaan, setelah pindah ke `/buku/13`, catatan
`onMounted` masih hanya berisi `12`, sedangkan `watch` mencatat `12,13`. Kalau data diambil di
`onMounted`, halaman tetap menampilkan data buku 12. Awasi parameternya:

```js
watch(() => route.params.id, (id) => ambilBuku(id), { immediate: true });
```

## 3. Pindah halaman lewat kode

```js
import { useRouter } from "vue-router";
const router = useRouter();

async function simpan() {
  await kirimKeServer();
  router.push({ name: "buku-detail", params: { id: 12 } });
}
```

`useRoute()` untuk **membaca** rute sekarang, `useRouter()` untuk **berpindah**.

## 4. Navigation guard

```js
router.beforeEach((to) => {
  const auth = useAuthStore(); // store Pinia (topik berikutnya)
  if (to.meta.butuhLogin && !auth.sudahLogin) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
});
```

- `beforeEach` dijalankan sebelum setiap perpindahan halaman.
- Mengembalikan lokasi lain berarti mengalihkan. Tidak mengembalikan apa-apa berarti boleh lanjut.
- `query.redirect` menyimpan tujuan awal, sehingga setelah login pengguna bisa dikembalikan ke sana.

Hasil percobaan: membuka `/rak-saya` sebelum login dialihkan ke `/login?redirect=/rak-saya`. Setelah
login, `/rak-saya` bisa dibuka.

**Guard hanya mengatur tampilan.** Siapa pun bisa memanggil API langsung. Data di rak pengguna tetap
harus dilindungi oleh backend (middleware `auth` dan policy di Laravel).

## 5. Refresh 404 di server

Dengan `createWebHistory`, URL terlihat bersih (`/buku/12`). Tapi saat halaman itu di-refresh,
browser meminta `/buku/12` ke server, padahal di server hanya ada `index.html`. Server harus diatur
supaya mengirim `index.html` untuk semua URL yang bukan file. Penjelasan lengkapnya ada di
[Level 4: deployment](../../../../level-4-fullstack-integrasi/materi-teori/05-deployment/01-dari-laptop-ke-internet/teori.md).

## Kesalahan umum

- `<a href="/rak-saya">` untuk tautan internal.
- Lupa bahwa params dan query adalah teks.
- Mengambil data di `onMounted` saja, lalu halaman tidak berubah saat params berganti.
- Menganggap guard sebagai pengaman data.
- Lupa mengatur server untuk SPA, lalu refresh menghasilkan 404.

## Ringkasan

- `createRouter` + `createWebHistory`, `<RouterView>` untuk tempat halaman, `<RouterLink>` untuk
  tautan.
- Params untuk identitas, query untuk pilihan tampilan. Keduanya teks.
- Awasi `route.params` kalau komponen yang sama dipakai untuk parameter berbeda.
- `beforeEach` mengalihkan pengguna yang belum login. Backend tetap wajib memeriksa.
- Lazy loading memperkecil unduhan awal. Route `/:pathMatch(.*)*` menangkap URL yang tidak dikenal.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [praktikum Vue](../../../materi-praktikum/TUGAS.md) soal 08.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [Pinia dan HTTP](../../06-pinia-dan-http/01-pinia-dan-http/teori.md).
