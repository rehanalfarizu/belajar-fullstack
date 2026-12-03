# Kunci Jawaban: Lifecycle dan Composable

Pembersihan timer di `onUnmounted` dan request yang saling menyalip (dengan dan tanpa
`AbortController`) sudah dicoba di Chromium dengan Vue 3.5 dan server lokal yang sengaja diperlambat.

---

## Soal 1

Setiap kali halaman dibuka, satu listener `resize` dan satu `setInterval` baru ditambahkan, dan
tidak pernah dihapus. Setelah 10 kali, ada 10 listener dan 10 timer yang berjalan bersamaan:
`cekNotifikasi` dipanggil 10 kali setiap 30 detik, dan komponen yang sudah tidak ada tetap tersimpan
di memori.

```js
let idTimer;
onMounted(() => {
  window.addEventListener("resize", hitungKolom);
  idTimer = setInterval(cekNotifikasi, 30000);
});
onUnmounted(() => {
  window.removeEventListener("resize", hitungKolom);
  clearInterval(idTimer);
});
```

## Soal 2

| Keadaan | Tampilan |
|---|---|
| Memuat | "Memuat..." atau skeleton |
| Sukses | Daftar peminjaman |
| Kosong | "Belum ada peminjaman" (sukses, tapi datanya kosong) |
| Gagal | Pesan error yang jelas, sebaiknya dengan tombol "Coba lagi" |

## Soal 3

`fetch` tidak melempar error untuk status 500. Kode menyimpan `{"message":"Server error"}` ke
`peminjaman`, sehingga `v-for` mencoba menampilkan object sebagai daftar, dan pesan gagal tidak
pernah muncul.

```js
const res = await fetch("/api/peminjaman");
if (!res.ok) throw new Error(`Server menjawab ${res.status}`);
peminjaman.value = await res.json();
```

## Soal 4

Dua request dikirim: `bu` lalu `bumi`. Request `bu` (hasilnya lebih banyak, misalnya) selesai lebih
lambat, sehingga jawabannya datang **terakhir** dan menimpa hasil `bumi`. Dalam percobaan, kasus
yang sama menampilkan hasil kata kunci lama.

Perbaikan: batalkan request sebelumnya dengan `AbortController` setiap kali kata kunci berubah
(lihat teori bagian 3).

## Soal 5

Request yang dibatalkan melempar error bernama `AbortError`, dan `catch` menganggapnya kegagalan.
Pembatalan itu disengaja, jadi abaikan:

```js
} catch (err) {
  if (err.name === "AbortError") return;
  status.value = "gagal";
}
```

## Soal 6

```js
// src/composables/useJam.js
import { ref, onMounted, onUnmounted } from "vue";

export function useJam() {
  const jam = ref(new Date().toLocaleTimeString("id-ID"));
  let idTimer;

  onMounted(() => {
    idTimer = setInterval(() => {
      jam.value = new Date().toLocaleTimeString("id-ID");
    }, 1000);
  });

  onUnmounted(() => clearInterval(idTimer));

  return { jam };
}
```

## Soal 7

**Tidak.** Setiap pemanggilan `usePencarian` menjalankan fungsinya dari awal dan membuat `ref` baru
di dalamnya. Kedua komponen punya `hasil` masing-masing. Kalau state memang perlu dibagi antar
komponen, pakai Pinia (atau `ref` yang dideklarasikan di luar fungsi composable, dengan sadar).
