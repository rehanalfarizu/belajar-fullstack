# Kunci Jawaban: Reaktivitas

Perilaku destructuring `reactive`, `toRefs`, cache `computed`, dan `nextTick` sudah dicoba di
Chromium dengan Vue 3.5.

---

## Soal 1

1. Di script, `poin++` mencoba mengganti isi variabel `poin` itu sendiri, bukan nilai di dalam
   `ref`. Karena `poin` dideklarasikan dengan `const`, klik tombol menghasilkan
   `TypeError: Assignment to constant variable.` Harus `poin.value += 5`.
2. Di template, `ref` sudah dibuka otomatis. Tulis `{{ poin }}`, bukan `{{ poin.value }}`.

```vue
<script setup>
import { ref } from "vue";
const poin = ref(10);
function tambahPoin() {
  poin.value += 5;
}
</script>

<template>
  <p>{{ poin }}</p>
  <button @click="tambahPoin">+5</button>
</template>
```

## Soal 2

`poin` tetap **40**. Destructuring mengambil nilainya saat itu saja.

```js
// cara 1
const { poin } = toRefs(anggota); // poin.value mengikuti anggota.poin

// cara 2
const poin = computed(() => anggota.poin);
```

(Atau tidak di-destructuring: pakai `anggota.poin` langsung.)

## Soal 3

a. `computed` · b. `watch` · c. `watch` · d. `computed` · e. `watch`

Aturannya: nilai yang bisa dihitung → `computed`. Tindakan ke luar (server, storage, judul tab) →
`watch`.

## Soal 4

`hapusPinjaman` lupa mengurangi `totalDenda`, sehingga total menjadi salah setelah ada yang dihapus.
Setiap fungsi yang mengubah `pinjaman` harus ingat memperbarui `totalDenda`, dan mudah ada yang
terlewat.

```js
const totalDenda = computed(() => pinjaman.value.reduce((t, p) => t + p.denda, 0));
```

Sekarang total selalu benar, apa pun yang mengubah `pinjaman`.

## Soal 5

**Dua kali.**

1. Saat halaman tampil: dihitung sekali, lalu hasilnya dipakai untuk ketiga tampilan (cache).
2. `catatan` berubah: tidak dihitung ulang, karena `subtotal` tidak membaca `catatan`.
3. `qty` berubah: dihitung ulang sekali.

## Soal 6

DOM belum diperbarui tepat setelah `formTerlihat.value = true`. Elemen `#catatan` belum dibuat,
sehingga `querySelector` mengembalikan `null` dan `.focus()` error.

```js
import { nextTick } from "vue";

async function tampilkanFormCatatan() {
  formTerlihat.value = true;
  await nextTick();
  document.querySelector("#catatan").focus();
}
```

(Lebih rapi lagi dengan *template ref*: `const inputCatatan = ref(null)` dan
`<input ref="inputCatatan">`, lalu `inputCatatan.value.focus()` setelah `nextTick`.)
