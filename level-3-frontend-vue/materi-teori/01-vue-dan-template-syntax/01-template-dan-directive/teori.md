# Vue: Template dan Directive

> Waktu baca: 20 menit. Prasyarat: [DOM dan event](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/11-dom-dan-event/teori.md).
> Contoh di jalur Vue diuji dengan Vue 3.5 di Chromium.

## Kenapa ini penting

Di topik DOM kamu menulis `document.querySelector`, `textContent`, dan `addEventListener` untuk
setiap perubahan tampilan. Untuk aplikasi kecil itu masih bisa. Untuk daftar buku yang bisa dicari,
dipinjam, dan dihapus, kode seperti itu cepat kusut: kamu harus ingat memperbarui setiap bagian
layar yang terpengaruh.

Vue membalik caranya: kamu **menjelaskan** tampilan berdasarkan data, dan Vue yang memperbarui DOM
saat data berubah.

## Analogi: papan skor otomatis

Dulu petugas mengganti angka papan skor dengan tangan setiap ada gol. Dengan papan skor otomatis,
petugas cukup mencatat skor di sistem, dan papan langsung menampilkannya. Template Vue adalah
desain papannya, data adalah skornya.

## 1. Single File Component

Di proyek Vite + Vue, setiap komponen adalah satu file `.vue`:

```vue
<script setup>
import { ref } from "vue";

const judul = ref("Katalog Perpustakaan");
const jumlah = ref(0);
</script>

<template>
  <h1>{{ judul }}</h1>
  <p>Dipinjam: {{ jumlah }}</p>
  <button @click="jumlah++">Pinjam</button>
</template>

<style scoped>
h1 { color: #1d4ed8; }
</style>
```

- `<script setup>`: data dan fungsi. Semua yang dideklarasikan di sini bisa langsung dipakai di
  template.
- `<template>`: HTML dengan tambahan sintaks Vue.
- `<style scoped>`: CSS yang hanya berlaku untuk komponen ini.

`ref` akan dibahas di topik berikutnya. Untuk sekarang: `ref` adalah data yang diawasi Vue.

## 2. Interpolasi `{{ }}`

```vue
<p>{{ buku.judul }} oleh {{ buku.penulis }}</p>
<p>Total: {{ harga * jumlah }}</p>
<p>{{ stok > 0 ? "Tersedia" : "Habis" }}</p>
```

Isinya ekspresi JavaScript pendek. Logika yang lebih panjang taruh di `computed` atau fungsi.

`{{ }}` selalu menampilkan **teks**. Kalau data berisi `<img src=x onerror="...">`, yang tampil
adalah tulisan itu apa adanya, dan kodenya tidak dijalankan. Hasil percobaan: teks tampil utuh, dan
penanda serangan tidak berubah.

## 3. Directive: atribut khusus berawalan `v-`

### `v-bind` (`:`) mengikat atribut ke data

```vue
<img :src="buku.sampul" :alt="buku.judul">
<button :disabled="stok === 0">Pinjam</button>
<li :class="{ habis: stok === 0, terpilih: id === idTerpilih }">...</li>
```

Tanpa `:`, nilainya teks biasa. `src="buku.sampul"` berarti alamat gambarnya adalah tulisan
"buku.sampul".

### `v-on` (`@`) mendengarkan event

```vue
<button @click="pinjam(buku)">Pinjam</button>
<form @submit.prevent="simpan">...</form>
<input @keyup.enter="cari">
```

`.prevent` sama dengan `event.preventDefault()`, jadi form tidak memuat ulang halaman.

### `v-if` dan `v-show`

```vue
<p v-if="daftar.length === 0">Belum ada buku.</p>
<ul v-else>...</ul>

<div v-show="panelTerbuka">Filter lanjutan</div>
```

Hasil percobaan setelah kondisinya menjadi salah:

| | Elemen masih ada di DOM? | Cara menyembunyikan |
|---|---|---|
| `v-if` | Tidak, dihapus | Elemen dibuang dan dibuat ulang saat kondisi benar lagi |
| `v-show` | Ya | `style="display: none"` |

Pakai `v-show` untuk yang sering dibuka-tutup (panel, tab). Pakai `v-if` untuk yang jarang berubah
atau berat.

### `v-for` dan `key`

```vue
<li v-for="buku in daftar" :key="buku.id">{{ buku.judul }}</li>
```

`key` membantu Vue mengenali setiap item saat daftar berubah. Pakai **id yang unik dan tetap**,
bukan index. Percobaan dengan dua baris (Andi, Budi), masing-masing punya kotak catatan. Catatan
diisi di baris Andi, lalu Andi dihapus:

| `key` | Yang tersisa |
|---|---|
| index (`:key="i"`) | Baris Budi, tapi kotak catatannya berisi **catatan milik Andi** |
| id (`:key="o.id"`) | Baris Budi dengan kotak catatan kosong (benar) |

Dengan index, Budi sekarang berada di index 0, sehingga Vue mengira ia adalah baris lama yang sama
dan memakai ulang elemen milik Andi. Ini bug yang sama dengan React.

### `v-model` menghubungkan input dan data dua arah

```vue
<input v-model.trim="kataKunci" placeholder="Cari judul">
<select v-model="kategori">
  <option value="">Semua</option>
  <option value="novel">Novel</option>
</select>
<input type="checkbox" v-model="hanyaTersedia">
```

Mengetik di input langsung mengubah data, dan mengubah data langsung mengubah isi input.
`.trim` membuang spasi di tepi, `.number` mengubah isian menjadi angka.

### `v-html`: hindari untuk data pengguna

```vue
<div v-html="komentar"></div>
```

`v-html` memasukkan teks sebagai **HTML**. Hasil percobaan dengan komentar
`<img src=x onerror="window.dibobol=true">`: gambar gagal dimuat, kode di `onerror` **dijalankan**,
dan `window.dibobol` menjadi `true`. Ini XSS. Untuk data dari pengguna, selalu pakai `{{ }}`.

## Kesalahan umum

- Lupa `:` sehingga atribut berisi teks, bukan data.
- `v-for` tanpa `key`, atau `key` berupa index pada daftar yang bisa berubah urutan atau dihapus.
- Memakai `v-if` dan `v-for` di elemen yang sama. Filter dulu dengan `computed`.
- Memakai `v-html` untuk komentar, nama, atau isian pengguna lainnya.
- Logika panjang di dalam `{{ }}`.

## Ringkasan

- Kamu menjelaskan tampilan berdasarkan data, Vue yang memperbarui DOM.
- `{{ }}` menampilkan teks dengan aman. `:` mengikat atribut, `@` mendengarkan event.
- `v-if` menghapus elemen, `v-show` hanya menyembunyikan.
- `v-for` butuh `key` unik dan tetap.
- `v-model` menghubungkan input dua arah. `v-html` berbahaya untuk data pengguna.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [praktikum Vue](../../../materi-praktikum/TUGAS.md) soal 01, 02, dan 11.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [ref, computed, dan watch](../../02-reactivity-ref-reactive-computed/01-ref-computed-dan-watch/teori.md).
