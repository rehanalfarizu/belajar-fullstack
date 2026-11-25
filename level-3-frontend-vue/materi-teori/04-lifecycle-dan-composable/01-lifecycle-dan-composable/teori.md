# Lifecycle dan Composable

> Waktu baca: 25 menit. Prasyarat: [reaktivitas](../../02-reactivity-ref-reactive-computed/01-ref-computed-dan-watch/teori.md),
> [async dan await](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/08-async-dan-await/teori.md),
> dan [props dan emit](../../03-component-props-emit-slot/01-props-emit-dan-slot/teori.md).

## Kenapa ini penting

Komponen tidak hidup selamanya. Ia muncul di layar, bekerja, lalu dihapus saat pengguna pindah
halaman. Kalau komponen memulai sesuatu (mengambil data, menjalankan timer, mendengarkan event
`window`) tanpa membereskannya, hasilnya bug yang sulit dilacak: timer yang terus berjalan, data lama
yang menimpa data baru, dan memori yang terus terpakai.

Composable menyelesaikan masalah lain: logika yang sama (misalnya mengambil data dengan status
loading dan error) tidak perlu ditulis ulang di setiap komponen.

## Analogi: menyewa kamar kos

Saat masuk (`onMounted`), kamu menyalakan lampu, kipas, dan memasang jam dinding. Saat pindah
(`onUnmounted`), kamu mematikan semuanya dan mencabut jam dinding. Kalau lupa, tagihan listrik terus
berjalan untuk kamar yang sudah tidak kamu tempati.

## 1. Lifecycle yang paling sering dipakai

```js
import { ref, onMounted, onUnmounted } from "vue";

const detik = ref(0);
let idTimer;

onMounted(() => {
  // komponen sudah ada di DOM: boleh mengambil data, menyalakan timer, membaca elemen
  idTimer = setInterval(() => detik.value++, 1000);
});

onUnmounted(() => {
  // komponen akan dihapus: bereskan semua yang dimulai
  clearInterval(idTimer);
});
```

Percobaan: komponen jam ditampilkan dengan `v-if`, lalu kondisinya dibuat salah. Console mencatat
`onUnmounted`, dan penghitung detak berhenti. Tanpa `clearInterval`, timer terus berjalan walaupun
komponennya sudah tidak ada.

Hal yang perlu dibereskan di `onUnmounted`:

| Dimulai dengan | Dibereskan dengan |
|---|---|
| `setInterval` / `setTimeout` | `clearInterval` / `clearTimeout` |
| `window.addEventListener` | `window.removeEventListener` |
| `fetch` yang masih berjalan | `AbortController.abort()` |

## 2. Mengambil data dengan empat keadaan

```js
const daftar = ref([]);
const status = ref("memuat"); // memuat | sukses | kosong | gagal
const pesanError = ref("");

onMounted(async () => {
  try {
    const res = await fetch("/api/buku");
    if (!res.ok) throw new Error(`Server menjawab ${res.status}`);
    daftar.value = await res.json();
    status.value = daftar.value.length === 0 ? "kosong" : "sukses";
  } catch (err) {
    status.value = "gagal";
    pesanError.value = err.message;
  }
});
```

```vue
<p v-if="status === 'memuat'">Memuat...</p>
<p v-else-if="status === 'gagal'" role="alert">Gagal: {{ pesanError }}</p>
<p v-else-if="status === 'kosong'">Belum ada buku.</p>
<ul v-else>...</ul>
```

Ingat: `fetch` tidak gagal untuk status 404 atau 500, jadi `res.ok` harus diperiksa.

## 3. Request yang saling menyalip

Pencarian yang mengirim request setiap kali kata kunci berubah punya masalah tersembunyi: request
lama bisa selesai **setelah** request baru.

Percobaan: kata kunci `a` (server butuh 600 ms) lalu segera `ab` (server butuh 100 ms):

| Versi | Hasil akhir di layar |
|---|---|
| Tanpa pembatalan | `hasil untuk a` (**salah**, jawaban lama datang terakhir dan menimpa) |
| Dengan `AbortController` | `hasil untuk ab` (benar), dan request `a` tercatat dibatalkan |

```js
let pengendali = null;

watch(kataKunci, async (q) => {
  pengendali?.abort();                 // batalkan request sebelumnya
  pengendali = new AbortController();
  try {
    const res = await fetch(`/api/buku?q=${encodeURIComponent(q)}`, { signal: pengendali.signal });
    hasil.value = await res.json();
  } catch (err) {
    if (err.name === "AbortError") return; // dibatalkan dengan sengaja, bukan error
    status.value = "gagal";
  }
});

onUnmounted(() => pengendali?.abort());
```

## 4. Composable: logika yang bisa dibawa ke mana-mana

Composable adalah fungsi biasa yang memakai `ref`, `computed`, `watch`, atau lifecycle, lalu
mengembalikan state dan fungsi. Namanya diawali `use`.

```js
// src/composables/usePencarian.js
import { ref, watch, onUnmounted } from "vue";

export function usePencarian(kataKunci, url) {
  const hasil = ref([]);
  const status = ref("diam");
  let pengendali = null;

  watch(kataKunci, async (q) => {
    pengendali?.abort();
    pengendali = new AbortController();
    status.value = "memuat";
    try {
      const res = await fetch(`${url}?q=${encodeURIComponent(q)}`, { signal: pengendali.signal });
      if (!res.ok) throw new Error(res.status);
      hasil.value = await res.json();
      status.value = "sukses";
    } catch (err) {
      if (err.name !== "AbortError") status.value = "gagal";
    }
  });

  onUnmounted(() => pengendali?.abort());

  return { hasil, status };
}
```

```vue
<script setup>
import { ref } from "vue";
import { usePencarian } from "@/composables/usePencarian";

const kataKunci = ref("");
const { hasil, status } = usePencarian(kataKunci, "/api/buku");
</script>
```

- Setiap komponen yang memanggil `usePencarian` mendapat state **sendiri**.
- Logika pembatalan dan empat keadaan cukup ditulis sekali.
- Kembalikan object berisi `ref`, lalu destructuring di komponen. `ref` tetap reaktif setelah
  di-destructuring (berbeda dengan properti object `reactive`).
- Composable yang tidak bergantung pada komponen (misalnya `useCounter`) bisa diuji dengan unit test
  biasa.

## Kesalahan umum

- Memulai timer atau event listener tanpa membereskannya di `onUnmounted`.
- Mengambil data di luar `onMounted` atau `watch`, sehingga berjalan di waktu yang tidak terduga.
- Tidak memeriksa `res.ok`.
- Tidak menangani request yang saling menyalip.
- Menganggap `AbortError` sebagai kegagalan dan menampilkan pesan error ke pengguna.
- Memanggil composable yang memakai lifecycle di dalam fungsi klik atau `setTimeout`. Panggil di
  bagian atas `<script setup>`.

## Ringkasan

- `onMounted`: komponen sudah di DOM. `onUnmounted`: bereskan timer, listener, dan request.
- Mengambil data: empat keadaan (memuat, sukses, kosong, gagal) dan periksa `res.ok`.
- Request yang saling menyalip diatasi dengan `AbortController`.
- Composable (`useXxx`) membungkus logika berstate supaya bisa dipakai ulang dan diuji.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [praktikum Vue](../../../materi-praktikum/TUGAS.md) soal 06, 07, dan 10.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [Vue Router](../../05-vue-router/01-routing-dan-guard/teori.md).
