# Soal Teori: Template dan Directive

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Bandingkan dengan DOM manual

```js
const tombol = document.querySelector("#pinjam");
const label = document.querySelector("#jumlah");
let jumlah = 0;
tombol.addEventListener("click", () => {
  jumlah++;
  label.textContent = jumlah;
});
```

Tulis versi Vue-nya dengan `<script setup>` dan template. Bagian mana dari kode di atas yang tidak
perlu lagi kamu tulis?

## Soal 2: Ada yang salah

```vue
<img src="buku.sampul" alt="buku.judul">
<button disabled="stok === 0">Pinjam</button>
```

Apa yang tampil atau terjadi? Perbaiki.

## Soal 3: v-if atau v-show?

Pilih dan jelaskan:

a. Pesan "Belum ada buku" saat daftar kosong.
b. Panel filter yang dibuka-tutup pengguna berkali-kali.
c. Halaman admin yang berat, hanya untuk pengguna tertentu.

## Soal 4: key

```vue
<li v-for="(anggota, i) in antrean" :key="i">
  {{ anggota.nama }} <input placeholder="Catatan">
</li>
```

Petugas mengetik catatan untuk anggota pertama, lalu anggota pertama dilayani dan dihapus dari
antrean. Apa yang terlihat di layar? Kenapa? Perbaiki.

## Soal 5: Form pencarian

Tulis template untuk: input teks `kataKunci` (spasi di tepi dibuang otomatis), select `kategori`
(Semua, Novel, Komik), checkbox `hanyaTersedia`, dan form yang memanggil `cari()` tanpa memuat ulang
halaman saat disubmit.

## Soal 6: Komentar

```vue
<div class="komentar" v-html="k.isi"></div>
```

Kenapa ini berbahaya kalau `k.isi` berasal dari pengguna? Apa penggantinya? Kalau komentar boleh
berisi format tebal atau miring, apa yang harus dilakukan?

## Soal 7: Tebak hasilnya

```vue
<script setup>
import { ref } from "vue";
const nama = ref("<b>Rina</b>");
</script>

<template>
  <p>{{ nama }}</p>
  <p v-html="nama"></p>
</template>
```
