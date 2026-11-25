# Soal Teori: Reaktivitas

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Kenapa tidak berubah?

```vue
<script setup>
import { ref } from "vue";
const poin = ref(10);
function tambahPoin() {
  poin++;
}
</script>

<template>
  <p>{{ poin.value }}</p>
  <button @click="tambahPoin">+5</button>
</template>
```

Ada dua kesalahan. Sebutkan dan perbaiki (tombol menambah 5).

## Soal 2: Destructuring

```js
const anggota = reactive({ nama: "Dodi", poin: 40 });
const { poin } = anggota;
anggota.poin = 90;
```

Berapa nilai `poin` sekarang? Tulis dua cara supaya `poin` tetap terhubung.

## Soal 3: computed atau watch?

a. Menampilkan jumlah buku yang dipinjam dari array `pinjaman`.
b. Menyimpan isi keranjang ke `localStorage` setiap berubah.
c. Mengambil hasil pencarian dari server saat `kataKunci` berubah.
d. Menampilkan teks "Habis" atau "Tersedia" dari `stok`.
e. Mengganti judul tab browser menjadi jumlah notifikasi.

## Soal 4: Total yang salah

```js
const pinjaman = ref([]);
const totalDenda = ref(0);

function tambahPinjaman(p) {
  pinjaman.value.push(p);
  totalDenda.value += p.denda;
}

function hapusPinjaman(id) {
  pinjaman.value = pinjaman.value.filter((p) => p.id !== id);
}
```

Apa masalahnya? Tulis ulang `totalDenda` dengan benar.

## Soal 5: Berapa kali dihitung?

```js
const harga = ref(5000);
const qty = ref(2);
const catatan = ref("");
const subtotal = computed(() => {
  console.log("hitung");
  return harga.value * qty.value;
});
```

`subtotal` ditampilkan tiga kali di template. Lalu `catatan.value = "titip"`. Lalu
`qty.value = 3`. Berapa kali "hitung" tercetak sejak halaman tampil? Jelaskan.

## Soal 6: Fokus input

```js
async function tampilkanFormCatatan() {
  formTerlihat.value = true;
  document.querySelector("#catatan").focus();
}
```

`#catatan` ada di dalam `v-if="formTerlihat"`. Kenapa baris kedua error? Perbaiki.
