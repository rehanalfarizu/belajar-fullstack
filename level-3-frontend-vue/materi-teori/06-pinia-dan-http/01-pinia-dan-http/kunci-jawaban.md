# Kunci Jawaban: Pinia dan HTTP

Store gaya setup, `storeToRefs` dibandingkan destructuring langsung, dan penolakan duplikat lewat
action sudah dicoba di Chromium dengan Vue 3.5 dan Pinia 4.1.

---

## Soal 1

a. `ref` di komponen · b. Store · c. `ref` di komponen · d. Store

## Soal 2

```js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useNotifikasiStore = defineStore("notifikasi", () => {
  const daftar = ref([]);
  let idBerikutnya = 1;

  const belumDibaca = computed(() => daftar.value.filter((n) => !n.dibaca).length);

  function tambah(pesan) {
    daftar.value.push({ id: idBerikutnya++, pesan, dibaca: false });
  }

  function tandaiSemuaDibaca() {
    daftar.value.forEach((n) => { n.dibaca = true; });
  }

  return { daftar, belumDibaca, tambah, tandaiSemuaDibaca };
});
```

## Soal 3

Destructuring langsung mengambil nilai `belumDibaca` saat itu saja, dan hubungannya dengan store
terputus. Dalam percobaan, angkanya tetap di nilai saat destructuring dilakukan, walaupun isi store
sudah bertambah.

```js
import { storeToRefs } from "pinia";
const { belumDibaca } = storeToRefs(notif);
```

(Atau pakai `notif.belumDibaca` langsung di template.)

## Soal 4

Aturan hanya berlaku di satu komponen. Dua komponen lain bisa menambah buku ke-4 atau buku yang sama
dua kali. Kalau aturan berubah, kamu harus mencari dan mengubah di banyak tempat.

Seharusnya aturan ada di **action** store (misalnya `tambah(buku)` yang memeriksa batas dan
duplikat), dan semua komponen memanggil action itu, bukan `push` langsung. (Dan backend tetap
memeriksa aturan yang sama.)

## Soal 5

Store ada di browser dan bisa diubah lewat DevTools atau console. Pengguna bisa mengubah
`store.totalDenda` menjadi 0 (atau mengirim request sendiri dengan `totalDenda: 0`), dan backend
menyimpannya sehingga denda lunas tanpa membayar.

Perbaikan: frontend hanya mengirim `pinjamanId`. Backend mengambil data peminjaman dari database,
menghitung denda sendiri berdasarkan tanggal jatuh tempo dan tanggal kembali, lalu memakai hasil
hitungannya. Angka dari frontend hanya untuk ditampilkan.

## Soal 6

```js
const riwayat = ref([]);
const status = ref("diam");

async function muatRiwayat() {
  status.value = "memuat";
  try {
    const res = await fetch("/api/riwayat", {
      headers: { Accept: "application/json" },
      credentials: "include",
    });
    if (!res.ok) throw new Error(`Server menjawab ${res.status}`);
    riwayat.value = (await res.json()).data;
    status.value = "sukses";
  } catch {
    status.value = "gagal";
  }
}
```

Tanpa `Accept: application/json`, Laravel bisa memperlakukan request seperti dari browser biasa.
Misalnya, pengguna yang belum login dialihkan ke halaman login (redirect) alih-alih mendapat JSON
401, sehingga `res.json()` gagal membaca HTML dan frontend sulit tahu apa yang terjadi.
