# Pinia dan HTTP: State Bersama dan Batas Kepercayaan

> Waktu baca: 20 menit. Prasyarat: [props dan emit](../../03-component-props-emit-slot/01-props-emit-dan-slot/teori.md),
> [lifecycle dan composable](../../04-lifecycle-dan-composable/01-lifecycle-dan-composable/teori.md),
> dan [Vue Router](../../05-vue-router/01-routing-dan-guard/teori.md). Contoh diuji dengan Pinia 4.1;
> `defineStore` gaya setup dan `storeToRefs` di sini ditulis dengan cara yang sama di Pinia 2 dan 3.

## Kenapa ini penting

Data pengguna yang login dibutuhkan di navbar, halaman rak, dan guard router. Daftar buku yang ingin
dipinjam dibutuhkan di kartu buku, ikon keranjang, dan halaman checkout. Meneruskan data seperti ini
lewat props dari komponen paling atas ke komponen yang jauh di bawah membuat kode melelahkan dan
rapuh. Pinia menyediakan satu tempat bersama yang bisa dibaca dan diubah oleh komponen mana pun.

## Analogi: papan pengumuman kantor

Daripada menyampaikan pesan dari orang ke orang secara berantai (props), pengumuman ditempel di satu
papan di lobi. Siapa pun bisa membacanya, dan perubahan langsung terlihat oleh semua. Tapi papan itu
ada di lobi yang bisa diakses siapa saja, jadi keputusan penting tetap harus diperiksa di kantor
pusat (backend).

## 1. Kapan butuh store?

| Situasi | Pakai |
|---|---|
| Data hanya dipakai satu komponen | `ref` di komponen itu |
| Parent dan anak langsung | Props dan emit |
| Banyak komponen yang berjauhan, atau dipakai di guard router | Store Pinia |

Jangan memasukkan semuanya ke store. State form atau status buka-tutup panel tetap milik komponennya.

## 2. Membuat store (gaya setup)

```js
// src/main.js
import { createPinia } from "pinia";
app.use(createPinia());
```

```js
// src/stores/pinjaman.js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const usePinjamanStore = defineStore("pinjaman", () => {
  // state
  const daftar = ref([]);

  // getter
  const jumlah = computed(() => daftar.value.length);
  const sudahPenuh = computed(() => jumlah.value >= 3);

  // action
  function tambah(buku) {
    if (sudahPenuh.value) return;
    if (daftar.value.some((b) => b.id === buku.id)) return; // tidak boleh ganda
    daftar.value.push({ id: buku.id, judul: buku.judul });
  }

  function hapus(id) {
    daftar.value = daftar.value.filter((b) => b.id !== id);
  }

  return { daftar, jumlah, sudahPenuh, tambah, hapus };
});
```

Gaya setup memakai hal yang sudah kamu kenal: `ref` menjadi state, `computed` menjadi getter, dan
fungsi menjadi action.

## 3. Memakai store di komponen

```vue
<script setup>
import { storeToRefs } from "pinia";
import { usePinjamanStore } from "@/stores/pinjaman";

const pinjaman = usePinjamanStore();
const { jumlah, sudahPenuh } = storeToRefs(pinjaman); // state & getter: storeToRefs
const { tambah } = pinjaman;                            // action: boleh langsung
</script>

<template>
  <span>Dipinjam: {{ jumlah }}</span>
  <button :disabled="sudahPenuh" @click="tambah(buku)">Pinjam</button>
</template>
```

Jebakan yang sama dengan `reactive`: destructuring store langsung memutus reaktivitas. Hasil
percobaan setelah menambah satu buku lagi:

| Cara | Nilai di layar |
|---|---|
| `const { jumlah } = storeToRefs(store)` | 2 (ikut berubah) |
| `const { jumlah } = store` | 1 (**tertinggal**) |
| `store.jumlah` langsung di template | 2 |

Dalam percobaan yang sama, menambah buku yang id-nya sama dua kali hanya menambah satu, karena action
`tambah` menolak duplikat.

## 4. HTTP di store

Action boleh `async`. Store bisa menyimpan data dari server beserta keadaannya:

```js
export const useKatalogStore = defineStore("katalog", () => {
  const buku = ref([]);
  const status = ref("diam"); // diam | memuat | sukses | gagal
  const pesanError = ref("");

  async function muat() {
    status.value = "memuat";
    try {
      const res = await fetch("/api/buku", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Server menjawab ${res.status}`);
      buku.value = (await res.json()).data;
      status.value = "sukses";
    } catch (err) {
      status.value = "gagal";
      pesanError.value = err.message;
    }
  }

  return { buku, status, pesanError, muat };
});
```

Komponen cukup memanggil `katalog.muat()` di `onMounted` dan menampilkan sesuai `status`.

Header `Accept: application/json` penting kalau backend-nya Laravel: dengan header itu, error
validasi dan "belum login" dijawab sebagai JSON (422 dan 401), bukan redirect.

## 5. Batas kepercayaan

Store Pinia hidup di browser pengguna. Isinya bisa dilihat **dan diubah** lewat Vue DevTools atau
console. Karena itu:

- **Harga, stok, denda, dan role** di store hanya untuk ditampilkan. Saat checkout atau meminjam,
  frontend mengirim id buku, dan **backend** yang mengambil harga dan stok dari database lalu
  memeriksa aturan.
- `sudahPenuh` di store mencegah pengguna menekan tombol, tapi batas pinjaman tetap harus diperiksa
  di backend. Pengguna bisa memanggil API langsung.
- Jangan menyimpan rahasia (kunci API berbayar) di store atau kode frontend.
- Kalau login memakai token, pahami risiko tempat menyimpannya (lihat
  [CORS dan cookie](../../../../level-4-fullstack-integrasi/materi-teori/02-cors-cookies/01-cors-dan-cookie/teori.md)).

## Kesalahan umum

- Memasukkan semua state ke Pinia, termasuk yang hanya dipakai satu komponen.
- Destructuring store tanpa `storeToRefs`.
- Mengubah state store dari banyak komponen secara langsung, bukan lewat action, sehingga aturan
  (seperti "tidak boleh ganda") terlewat.
- Mempercayai harga atau role dari store saat mengirim pesanan.
- Tidak menyimpan status loading dan error, sehingga layar kosong saat request gagal.

## Ringkasan

- Store untuk state yang dipakai banyak komponen berjauhan atau oleh guard router.
- Gaya setup: `ref` = state, `computed` = getter, fungsi = action.
- `storeToRefs` untuk state dan getter. Action boleh diambil langsung.
- Action boleh async dan menyimpan status permintaan HTTP.
- Store ada di browser dan bisa diubah. Backend yang memutuskan.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [praktikum Vue](../../../materi-praktikum/TUGAS.md) soal 09 dan 10.
- Referensi lengkap: [README.md](../README.md) dan [performa dan keamanan Vue](../../02-performance-security.md).
- Fase berikutnya: [Level 4: integrasi fullstack](../../../../level-4-fullstack-integrasi/materi-teori/00-mulai-di-sini.md).
