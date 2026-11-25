# Kunci Jawaban: Props, Emit, dan Slot

Peringatan props readonly, validator props dan emit, emit dengan payload, `v-model` komponen
(pola `modelValue` + `update:modelValue`), dan slot sudah dicoba di Chromium dengan Vue 3.5.

---

## Soal 1

```js
defineProps({
  nama: { type: String, required: true },
  poin: { type: Number, default: 0, validator: (v) => v >= 0 },
  aktif: { type: Boolean, default: true },
});
```

```vue
<KartuAnggota nama="Rina" :poin="75" :aktif="false" />
```

## Soal 2

Tanpa `:`, `poin` diterima sebagai **teks** `"75"`. Vue memberi peringatan tipe di console (kalau
props didefinisikan dengan `type: Number`). `poin + 25` menghasilkan `"7525"` (teks disambung),
bukan `100`. Perbaikan: `:poin="75"`.

## Soal 3

Props hanya bisa dibaca. Vue memberi peringatan `Set operation on key "poin" failed: target is
readonly.` dan nilainya tidak berubah.

```vue
<!-- child -->
<script setup>
const props = defineProps({ poin: Number });
const emit = defineEmits(["tambah-bonus"]);
</script>
<template>
  <button @click="emit('tambah-bonus', 10)">Bonus</button>
</template>
```

```vue
<!-- parent -->
<KartuAnggota :poin="anggota.poin" @tambah-bonus="(n) => (anggota.poin += n)" />
```

## Soal 4

1. `DaftarBuku` memegang data (`const daftar = ref([...])`) dan mengirim setiap buku ke `KartuBuku`
   lewat props.
2. Saat tombol diklik, `KartuBuku` memanggil `emit("kembalikan", props.id)`. Kartu tidak mengubah
   daftar.
3. `DaftarBuku` mendengarkan `@kembalikan="hapusDariDaftar"` dan menjalankan
   `daftar.value = daftar.value.filter((b) => b.id !== id)`.
4. Karena `daftar` berubah, Vue menggambar ulang daftar, dan kartu itu hilang.

(Di aplikasi nyata, parent juga mengirim request ke backend sebelum atau sesudah mengubah daftar.)

## Soal 5

```vue
<!-- Dialog.vue -->
<template>
  <div class="dialog" role="dialog">
    <h2><slot name="judul" /></h2>
    <div class="isi"><slot /></div>
    <footer><slot name="aksi"><button>OK</button></slot></footer>
  </div>
</template>
```

```vue
<!-- halaman B -->
<Dialog>
  <template #judul>Info Denda</template>
  <p>Denda Anda Rp6.000.</p>
  <template #aksi><button @click="tutup">Tutup</button></template>
</Dialog>
```

## Soal 6

**Tidak benar.** Validator di `defineEmits` hanya memberi **peringatan** di mode pengembangan. Dalam
percobaan, event dengan data yang salah tetap dikirim ke parent. Di build production, pemeriksaannya
tidak ada sama sekali. Validator membantu menemukan bug saat mengembangkan. Data yang dikirim ke
server tetap harus divalidasi di backend.

## Soal 7

```vue
<!-- InputTanggal.vue -->
<script setup>
const tanggal = defineModel({ type: String, default: "" });
</script>

<template>
  <input type="date" v-model="tanggal">
</template>
```

Setara dengan prop `modelValue` dan event `update:modelValue` yang ditulis manual.
