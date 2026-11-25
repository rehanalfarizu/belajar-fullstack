# Reaktivitas: ref, reactive, computed, dan watch

> Waktu baca: 25 menit. Prasyarat: [template dan directive](../../01-vue-dan-template-syntax/01-template-dan-directive/teori.md)
> dan [array method](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/04-array-dan-method-array/teori.md).

## Kenapa ini penting

Reaktivitas adalah inti Vue: data berubah, tampilan ikut berubah. Hampir semua bug pemula di Vue
berasal dari salah paham di sini: lupa `.value`, data yang "tidak mau berubah" di layar, atau
`watch` yang dipakai untuk hal yang seharusnya `computed`.

## Analogi: spreadsheet

Di spreadsheet, sel `C1 = A1 * B1`. Ubah `A1`, dan `C1` langsung berubah sendiri. Kamu tidak perlu
memberi tahu `C1`. `ref` adalah sel isian (`A1`, `B1`), `computed` adalah sel rumus (`C1`), dan
`watch` adalah aturan "kalau `A1` berubah, kirim email ke atasan", yaitu tindakan di luar tabel.

## 1. `ref`: kotak berisi nilai

```js
import { ref } from "vue";

const jumlah = ref(0);
jumlah.value++;          // di <script>: pakai .value
```

```vue
<p>{{ jumlah }}</p>      <!-- di template: tanpa .value -->
```

`ref` membungkus nilai dalam object supaya Vue tahu kapan nilainya dibaca dan diubah. Di
`<script>`, isinya di `.value`. Di template, Vue membukanya otomatis.

`ref` bisa berisi apa saja, termasuk array dan object. Perubahan di dalamnya juga diawasi:

```js
const daftar = ref([{ id: 1, judul: "Laskar Pelangi" }]);
daftar.value.push({ id: 2, judul: "Bumi Manusia" }); // tampilan ikut berubah
```

## 2. `reactive`: object yang diawasi langsung

```js
import { reactive } from "vue";

const form = reactive({ nama: "Budi", kota: "Jogja" });
form.nama = "Sari"; // tanpa .value
```

Lebih ringkas untuk object, tapi ada jebakan: **destructuring memutus reaktivitas**.

```js
const { nama } = form;          // nama hanyalah teks biasa "Budi"
const { kota } = toRefs(form);  // kota adalah ref yang tetap terhubung
```

Hasil percobaan setelah `form.nama = "Sari"` dan `form.kota = "Solo"`: `nama` tetap menampilkan
`Budi`, `kota` menampilkan `Solo`, dan `form.nama` menampilkan `Sari`.

Karena jebakan ini, banyak tim memakai `ref` untuk semuanya. Itu pilihan aman untuk pemula.

## 3. `computed`: nilai turunan

```js
import { ref, computed } from "vue";

const keranjang = ref([
  { id: 1, judul: "A", harga: 10000, qty: 2 },
  { id: 2, judul: "B", harga: 5000, qty: 1 },
]);

const total = computed(() =>
  keranjang.value.reduce((t, b) => t + b.harga * b.qty, 0),
);
```

- Nilainya dihitung dari data lain, dan **tidak diubah langsung**.
- **Di-cache**: hanya dihitung ulang kalau data yang dipakainya berubah. Dalam percobaan, `total`
  ditampilkan dua kali di template dan ada perubahan data lain yang tidak berhubungan, tapi fungsinya
  hanya dijalankan **sekali**. Setelah item baru ditambahkan ke keranjang, baru dihitung ulang.

Jangan menyimpan nilai turunan di `ref` terpisah lalu memperbaruinya manual. Mudah lupa, dan
nilainya bisa tidak sinkron.

```js
// JANGAN
const total = ref(0);
function tambah(item) {
  keranjang.value.push(item);
  total.value += item.harga * item.qty; // lupa di tempat lain → total salah
}
```

## 4. `watch`: tindakan saat data berubah

```js
import { watch } from "vue";

watch(kataKunci, (baru, lama) => {
  console.log(`kata kunci berubah: ${lama} → ${baru}`);
  ambilHasilPencarian(baru);  // efek samping: request ke server
});
```

Pakai `watch` untuk **efek samping**: request ke server, menyimpan ke `localStorage`, mengubah
judul tab. Bukan untuk menghitung nilai, karena itu tugas `computed`.

| Kebutuhan | Pakai |
|---|---|
| Nilai yang bisa dihitung dari data lain | `computed` |
| Melakukan sesuatu saat data berubah | `watch` |

Opsi yang sering dipakai: `{ immediate: true }` (jalankan juga saat pertama kali), `{ deep: true }`
(awasi perubahan di dalam object). `watchEffect(fn)` menjalankan `fn` sekali dan mengulangnya setiap
data yang dibaca di dalamnya berubah.

## 5. DOM tidak langsung berubah: `nextTick`

Vue mengumpulkan perubahan dan memperbarui DOM sekaligus, bukan setiap baris. Hasil percobaan:

```js
async function tambah() {
  jumlah.value++;
  console.log(el.textContent); // 0, DOM belum diperbarui
  await nextTick();
  console.log(el.textContent); // 1
}
```

Kalau kamu perlu membaca atau memfokuskan elemen setelah data berubah (misalnya fokus ke input yang
baru muncul), tunggu `nextTick()` dulu.

## Kesalahan umum

- Lupa `.value` di `<script>` (`jumlah++` pada `const jumlah = ref(0)` menghasilkan
  `TypeError: Assignment to constant variable.`), atau menulis `.value` di template.
- Destructuring object `reactive`, lalu heran tampilan tidak berubah.
- Mengganti seluruh object `reactive` dengan object baru (`form = reactive({...})`), sehingga
  template masih memegang object lama.
- Memakai `watch` untuk menghitung nilai turunan.
- Mengubah nilai `computed` secara langsung.

## Ringkasan

- `ref`: `.value` di script, tanpa `.value` di template. Aman untuk semua tipe.
- `reactive`: untuk object, tapi destructuring memutus reaktivitas. `toRefs` memperbaikinya.
- `computed`: nilai turunan yang di-cache. Jangan disalin ke `ref` terpisah.
- `watch`: untuk efek samping saat data berubah.
- DOM diperbarui setelahnya. `nextTick()` untuk menunggu.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [praktikum Vue](../../../materi-praktikum/TUGAS.md) soal 01, 02, dan 05.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [props, emit, dan slot](../../03-component-props-emit-slot/01-props-emit-dan-slot/teori.md).
