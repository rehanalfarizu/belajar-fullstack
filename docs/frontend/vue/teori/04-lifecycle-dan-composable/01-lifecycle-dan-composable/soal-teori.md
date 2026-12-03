# Soal Teori: Lifecycle dan Composable

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Bocor

```js
onMounted(() => {
  window.addEventListener("resize", hitungKolom);
  setInterval(cekNotifikasi, 30000);
});
```

Pengguna membuka dan menutup halaman ini 10 kali tanpa memuat ulang browser. Apa yang terjadi?
Perbaiki.

## Soal 2: Empat keadaan

Sebutkan empat keadaan saat mengambil daftar peminjaman, dan apa yang ditampilkan di setiap keadaan.

## Soal 3: Status 500

```js
onMounted(async () => {
  try {
    const res = await fetch("/api/peminjaman");
    peminjaman.value = await res.json();
  } catch {
    pesan.value = "Gagal memuat";
  }
});
```

Server menjawab 500 dengan body `{"message":"Server error"}`. Apa yang terjadi? Perbaiki.

## Soal 4: Jawaban lama menimpa

Pengguna mengetik `bu` lalu `bumi` dengan cepat di kolom pencarian. Layar akhirnya menampilkan hasil
untuk `bu`. Jelaskan kenapa bisa terjadi dan bagaimana memperbaikinya.

## Soal 5: AbortError

Setelah memasang `AbortController`, pesan "Gagal memuat" kadang muncul sekilas saat mengetik cepat,
padahal server baik-baik saja. Kenapa? Perbaiki bagian `catch`.

## Soal 6: Tulis composable

Tulis composable `useJam()` yang mengembalikan `ref` berisi jam sekarang (teks, diperbarui setiap
detik), dan membereskan timer-nya sendiri saat komponen dihapus.

## Soal 7: State bersama atau sendiri?

Dua komponen di halaman yang sama memanggil `usePencarian(...)`. Apakah keduanya berbagi `hasil` yang
sama? Kenapa?
