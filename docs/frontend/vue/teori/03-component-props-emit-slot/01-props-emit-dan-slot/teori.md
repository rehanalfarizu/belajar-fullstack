# Komponen: Props, Emit, dan Slot

> Waktu baca: 20 menit. Prasyarat: [reaktivitas](../../02-reactivity-ref-reactive-computed/01-ref-computed-dan-watch/teori.md).

## Kenapa ini penting

Halaman katalog yang ditulis dalam satu file bisa mencapai ratusan baris dan sulit diubah. Dengan
komponen, tampilan dipecah menjadi bagian kecil yang bisa dipakai ulang: kartu buku, kotak pencarian,
tombol pinjam. Supaya bagian-bagian itu bisa bekerja sama, mereka perlu cara berkomunikasi yang
jelas.

## Analogi: pesanan di restoran

- **Props** adalah kertas pesanan dari pelayan (parent) ke dapur (child): "nasi goreng, pedas."
  Dapur memasak sesuai pesanan, tapi tidak boleh mengubah kertas pesanannya.
- **Emit** adalah bel dari dapur ke pelayan: "pesanan meja 5 siap." Dapur tidak mengantar sendiri,
  ia memberi tahu, dan pelayan yang memutuskan langkah berikutnya.
- **Slot** adalah piring kosong yang disiapkan dapur, dan pelayan yang menata hiasannya.

## 1. Props: data turun dari parent

```vue
<!-- KartuBuku.vue -->
<script setup>
const props = defineProps({
  judul: { type: String, required: true },
  stok: { type: Number, default: 0, validator: (v) => v >= 0 },
});
</script>

<template>
  <article>
    <h3>{{ judul }}</h3>
    <p>Stok: {{ stok }}</p>
  </article>
</template>
```

```vue
<!-- parent -->
<KartuBuku judul="Laskar Pelangi" :stok="3" />
```

Perhatikan `:stok="3"`. Tanpa `:`, nilainya teks `"3"`, bukan angka.

Validasi props hanya berjalan di mode pengembangan dan hanya memberi **peringatan**. Hasil
percobaan dengan `:stok="-1"`: komponen tetap tampil, dan console menampilkan
`[Vue warn]: Invalid prop: custom validator check failed for prop "stok".`

### Props hanya bisa dibaca

```js
props.stok = 99; // jangan
```

Hasil percobaan: muncul `[Vue warn] Set operation on key "stok" failed: target is readonly.`, dan
tampilan tetap `3`. Data dimiliki parent. Kalau child ingin mengubahnya, child **memberi tahu**
parent lewat emit.

## 2. Emit: kabar naik ke parent

```vue
<!-- KartuBuku.vue -->
<script setup>
const props = defineProps({ id: Number, judul: String });
const emit = defineEmits(["pinjam"]);
</script>

<template>
  <button @click="emit('pinjam', { id: props.id, judul: props.judul })">Pinjam</button>
</template>
```

```vue
<!-- parent -->
<KartuBuku v-for="b in daftar" :key="b.id" :id="b.id" :judul="b.judul" @pinjam="catatPinjaman" />
```

```js
function catatPinjaman(buku) {
  pinjaman.value.push(buku);
}
```

Hasil percobaan: setelah tombol diklik, parent menerima `{"id":7,"judul":"Laskar Pelangi"}`.

`defineEmits` juga bisa berisi fungsi validasi (`{ pinjam: (p) => typeof p?.id === "number" }`).
Seperti props, kegagalannya hanya **peringatan** di mode pengembangan. Dalam percobaan, event dengan
data yang salah tetap sampai ke parent. Validasi ini membantu menemukan bug, bukan pengaman.

## 3. `v-model` di komponen sendiri

Untuk komponen input buatan sendiri, `defineModel` (Vue 3.4 ke atas) membuat `v-model` bekerja:

```vue
<!-- InputCari.vue -->
<script setup>
const kataKunci = defineModel({ type: String, default: "" });
</script>

<template>
  <input v-model="kataKunci" placeholder="Cari judul atau penulis">
</template>
```

```vue
<!-- parent -->
<InputCari v-model="cari" />
<p>Mencari: {{ cari }}</p>
```

Di balik layar, ini sama dengan prop `modelValue` plus event `update:modelValue`. Dalam percobaan
dengan pola itu, mengetik di input anak langsung mengubah `cari` di parent.

## 4. Slot: ruang kosong untuk diisi parent

```vue
<!-- Kartu.vue -->
<template>
  <article class="kartu">
    <header><slot name="judul">Tanpa judul</slot></header>
    <slot />
    <footer><slot name="aksi" /></footer>
  </article>
</template>
```

```vue
<!-- parent -->
<Kartu>
  <template #judul>Laskar Pelangi</template>
  <p>Kisah sepuluh anak di Belitung.</p>
  <template #aksi><button>Pinjam</button></template>
</Kartu>
```

- `<slot />` tanpa nama menerima isi biasa.
- `<slot name="aksi" />` diisi dengan `<template #aksi>`.
- Isi di dalam `<slot>` adalah tampilan cadangan kalau parent tidak mengisinya. Dalam percobaan,
  kartu tanpa isi slot `aksi` menampilkan teks cadangannya.

### Props atau slot?

| Kebutuhan | Pakai |
|---|---|
| Data sederhana (teks, angka, status) | Props |
| Bagian tampilan yang berbeda-beda (tombol, ikon, tata letak) | Slot |

## 5. Data mengalir satu arah

```
Parent (pemilik data)
  │ props ↓          ↑ emit
Child (menampilkan dan memberi kabar)
```

Kalau dua komponen yang berjauhan membutuhkan data yang sama, meneruskan props melewati banyak
tingkat menjadi melelahkan. Di situ Pinia dibutuhkan (topik 6).

## Kesalahan umum

- Mengubah props di child.
- Lupa `:` sehingga angka atau boolean dikirim sebagai teks.
- Child mengubah data parent lewat cara lain (misalnya memodifikasi object yang diterima lewat props)
  daripada emit. Kodenya jalan, tapi sulit ditelusuri.
- Membuat terlalu banyak props untuk mengatur tampilan, padahal slot lebih cocok.
- Menganggap validator props atau emit sebagai pengaman. Itu hanya peringatan saat pengembangan.

## Ringkasan

- Props: data turun dari parent, hanya bisa dibaca oleh child.
- Emit: child memberi kabar ke parent, parent yang mengubah data.
- `defineModel` membuat `v-model` bekerja di komponen buatan sendiri.
- Slot: parent mengisi bagian tampilan child. Ada slot bernama dan isi cadangan.
- Validasi props dan emit hanya peringatan di mode pengembangan.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [praktikum Vue](../../../../../../labs/frontend/vue/TUGAS.md) soal 03, 04, dan 05.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [lifecycle dan composable](../../04-lifecycle-dan-composable/01-lifecycle-dan-composable/teori.md).
