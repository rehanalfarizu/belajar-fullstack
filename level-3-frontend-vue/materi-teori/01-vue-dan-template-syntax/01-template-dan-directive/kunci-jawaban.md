# Kunci Jawaban: Template dan Directive

Perilaku `v-if`/`v-show`, `key` index, `{{ }}`, dan `v-html` sudah dicoba di Chromium dengan
Vue 3.5.

---

## Soal 1

```vue
<script setup>
import { ref } from "vue";
const jumlah = ref(0);
</script>

<template>
  <button @click="jumlah++">Pinjam</button>
  <p>{{ jumlah }}</p>
</template>
```

Yang tidak perlu ditulis lagi: `querySelector` untuk mencari elemen, `addEventListener`, dan
`label.textContent = jumlah`. Vue memperbarui tampilan sendiri setiap `jumlah` berubah.

## Soal 2

Tanpa `:`, nilai atribut adalah teks biasa:

- `src="buku.sampul"`: browser mencari gambar di alamat bernama "buku.sampul", sehingga gambar rusak.
  `alt` berisi tulisan "buku.judul".
- `disabled="stok === 0"`: atribut `disabled` ada (dengan nilai teks apa pun), sehingga tombol
  **selalu** nonaktif.

```vue
<img :src="buku.sampul" :alt="buku.judul">
<button :disabled="stok === 0">Pinjam</button>
```

## Soal 3

a. `v-if` (dengan `v-else` untuk daftarnya). Jarang berubah.
b. `v-show`. Sering dibuka-tutup, jadi cukup disembunyikan dengan CSS daripada dibuat ulang.
c. `v-if`. Tidak dibuat sama sekali kalau tidak dibutuhkan. (Pemeriksaan hak akses tetap wajib di
   backend.)

## Soal 4

Baris anggota kedua tampil dengan catatan yang tadi diketik untuk anggota pertama. Dengan
`key="i"`, anggota kedua sekarang punya key 0, sehingga Vue mengira ia adalah baris lama dan memakai
ulang elemen (termasuk isi input) milik anggota pertama. Dalam percobaan, hasilnya persis seperti
ini.

```vue
<li v-for="anggota in antrean" :key="anggota.id">
```

## Soal 5

```vue
<form @submit.prevent="cari">
  <input v-model.trim="kataKunci" placeholder="Cari judul">
  <select v-model="kategori">
    <option value="">Semua</option>
    <option value="novel">Novel</option>
    <option value="komik">Komik</option>
  </select>
  <label><input type="checkbox" v-model="hanyaTersedia"> Hanya yang tersedia</label>
  <button type="submit">Cari</button>
</form>
```

## Soal 6

`v-html` memasukkan isi sebagai HTML. Pengguna bisa menulis `<img src=x onerror="...">`, dan kode
itu dijalankan di browser setiap orang yang membaca komentar (XSS). Dalam percobaan, kode di
`onerror` benar-benar berjalan.

Pengganti: `<div class="komentar">{{ k.isi }}</div>`.

Kalau format diperlukan, pakai format terbatas (misalnya Markdown) yang diubah menjadi HTML lalu
**dibersihkan** dengan library sanitasi (seperti DOMPurify) sebelum ditampilkan. Sebaiknya juga
dibersihkan di backend saat disimpan.

## Soal 7

- Baris pertama menampilkan teks `<b>Rina</b>` apa adanya.
- Baris kedua menampilkan **Rina** dengan huruf tebal, karena dibaca sebagai HTML.
