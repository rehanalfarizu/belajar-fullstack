# Problem Solving dan Debugging: Saat Kode Tidak Jalan

> Waktu baca: 25 menit. Topik ini paling berguna dibaca ulang setiap kali kamu buntu.

## Kenapa ini penting

Kode yang langsung benar di percobaan pertama itu jarang, bahkan untuk developer senior.
Bedanya, developer senior tidak panik. Mereka punya **urutan langkah** yang sama setiap
kali menemukan masalah, jadi buntu tidak berlangsung lama.

Di interview, pertanyaan "ceritakan bug paling susah yang pernah kamu temui" hampir
selalu muncul. Yang dinilai bukan bug-nya, tapi **cara** kamu menemukannya. Kalau
jawabanmu "saya tanya AI lalu berhasil", itu tidak menunjukkan apa-apa.

Topik ini dibagi dua: memecahkan masalah baru (kodenya belum ada) dan debugging
(kodenya ada tapi salah).

## Bagian 1: Memecahkan masalah baru

Langkahnya diambil dari buku klasik George Pólya, *How to Solve It*:

1. **Pahami masalahnya.** Tulis ulang soal dengan kata sendiri. Tentukan input, output,
   aturan, dan kasus tepi (lihat [computational thinking](../01-computational-thinking/teori.md)).
2. **Buat rencana.** Tulis pseudocode. Pernah menyelesaikan masalah yang mirip? Pakai
   lagi polanya.
3. **Jalankan rencana.** Terjemahkan pseudocode ke kode, sedikit demi sedikit. Jalankan
   setiap beberapa baris, jangan menunggu semuanya selesai.
4. **Periksa kembali.** Coba kasus tepi. Bisakah kodenya lebih sederhana?

Langkah 3 sering diremehkan. Menulis 50 baris lalu menjalankannya sekali berarti kalau
ada error, tersangkanya 50 baris. Menulis 5 baris lalu menjalankannya berarti
tersangkanya hanya 5.

Pembahasan lebih dalam (tabel telusur, metode dua dugaan, rasa kompleksitas) ada di
[modul cara berpikir](../../../../modul-logika-problem-solving/00-cara-berpikir.md).

## Bagian 2: Debugging dalam enam langkah

*Bug* adalah kesalahan dalam program; *debugging* adalah proses menemukan dan
memperbaikinya. Kita pakai satu contoh nyata.

```javascript
function hitungDiskon(pesanan) {
  if (pesanan.member) {
    return pesanan.total * 0.1;
  }
  return 0;
}

const pesanan = { totl: 100000, member: true };
console.log(hitungDiskon(pesanan)); // NaN
```

Seharusnya keluar 10.000, tapi yang keluar `NaN` (*Not a Number*). Tidak ada pesan error.

### Langkah 1: Buat bug-nya muncul lagi, dengan pasti

Sebelum memperbaiki, pastikan kamu bisa memunculkan bug itu kapan saja dengan input
yang sama. Catat inputnya. Bug yang "kadang muncul, kadang tidak" hampir mustahil
diperbaiki sebelum kamu tahu syarat munculnya.

Di contoh ini: input `{ totl: 100000, member: true }` selalu menghasilkan `NaN`.

### Langkah 2: Baca semua petunjuk yang ada

Kalau ada pesan error, baca sampai habis (lihat [membaca kode](../02-membaca-kode/teori.md)).
Kalau tidak ada, hasil yang salah itu sendiri adalah petunjuk.

`NaN` muncul kalau kita berhitung dengan sesuatu yang bukan angka, misalnya
`undefined * 0.1`. Jadi tersangkanya: ada nilai yang `undefined` di perhitungan.

### Langkah 3: Persempit tempatnya

Pasang `console.log` di tengah jalan, lihat nilainya benar atau sudah salah di situ.

```javascript
function hitungDiskon(pesanan) {
  console.log("pesanan:", pesanan);
  console.log("total:", pesanan.total);
  // ...
}
```

```text
pesanan: { totl: 100000, member: true }
total: undefined
```

Untuk kode yang panjang, pasang `console.log` di **tengah**. Kalau nilainya sudah salah
di tengah, bug ada di paruh pertama. Kalau masih benar, bug ada di paruh kedua. Ulangi.
Dengan cara membelah dua seperti ini, 100 baris bisa dipersempit ke beberapa baris
dalam enam atau tujuh langkah.

### Langkah 4: Tulis dua dugaan, uji satu per satu

Jangan langsung mengubah kode. Tulis dulu dugaanmu:

1. `total` belum dihitung saat `hitungDiskon` dipanggil.
2. Nama properti di data berbeda dengan yang dibaca kode.

Uji dugaan 2: lihat output `pesanan:` di atas. Ternyata tertulis `totl`, bukan `total`.
Salah ketik. Dugaan 2 terbukti.

Kenapa harus dua dugaan? Karena dugaan pertama yang terpikir sering salah, dan kalau
kamu hanya punya satu, kamu akan terus mengubah kode untuk "membuktikan" dugaan itu.

### Langkah 5: Perbaiki satu hal, lalu jalankan lagi

Perbaiki **penyebabnya**, bukan gejalanya.

```javascript
const pesanan = { total: 100000, member: true };
```

Hindari perbaikan yang hanya menutupi gejala:

```javascript
return (pesanan.total || 0) * 0.1; // NaN hilang, tapi diskon jadi 0. Bug-nya bersembunyi.
```

Kode tidak error lagi, tapi pelanggan member tidak dapat diskon. Bug yang tersembunyi
lebih berbahaya daripada bug yang kelihatan.

Ubah **satu** hal setiap kali, lalu jalankan. Kalau kamu mengubah tiga hal sekaligus
dan berhasil, kamu tidak tahu mana yang memperbaiki.

### Langkah 6: Cegah terulang

Tanyakan: bagaimana supaya bug seperti ini ketahuan lebih cepat lain kali?

- Tambahkan pengecekan di awal fungsi kalau datanya tidak lengkap.
- Tulis tes kecil untuk kasus ini (dibahas di Minggu 8).
- TypeScript akan langsung memberi tanda merah untuk `totl` (dibahas di Minggu 14).
- Tulis di jurnal: gejalanya apa, penyebabnya apa, cara menemukannya bagaimana. Catatan
  ini nanti jadi bahan jawaban interview.

## Pola bug yang sering muncul

| Gejala | Tersangka utama |
|---|---|
| `NaN` | Berhitung dengan `undefined` atau teks yang bukan angka |
| `"21"` padahal harusnya 3 | Angka dari form masih berupa teks, `+` menggabungkan |
| `Cannot read properties of undefined` | Data belum ada, salah nama properti, atau index di luar batas |
| Hasil kurang satu item | Perulangan mulai dari 1, atau `<` dan `<=` tertukar |
| Kode benar di laptop, salah di server | Beda data, beda versi, atau variabel lingkungan (`.env`) belum diisi |
| Tadi jalan, sekarang tidak | Lihat apa yang berubah: `git diff` |

Contoh yang kedua:

```javascript
const jumlahLama = "2"; // dari input form
const tambah = 1;
console.log(jumlahLama + tambah);         // "21"
console.log(Number(jumlahLama) + tambah); // 3
```

## Teknik tambahan

- **Jelaskan ke bebek karet.** Ceritakan kodemu baris per baris ke benda mati (atau ke
  teman yang tidak paham kode). Sering kali bug ketemu di tengah kalimat, karena kamu
  dipaksa mengatakan apa yang **sebenarnya** ditulis, bukan apa yang kamu kira.
- **Buat contoh terkecil.** Salin bagian yang bermasalah ke file baru, buang semua yang
  tidak perlu sampai tinggal beberapa baris yang masih memunculkan bug.
- **Istirahat.** Setelah 30 menit tanpa kemajuan, jalan sebentar. Otak tetap bekerja.
- **Lihat apa yang berubah.** Kalau tadi jalan dan sekarang tidak, `git diff` menunjukkan
  persis apa yang berubah sejak commit terakhir.

## Kapan dan bagaimana minta tolong

Aturannya ada di rencana belajarmu: buntu minimal 30 menit **dan** sudah menguji dua
dugaan. Setelah itu, bertanya ke teman, forum, atau AI itu wajar. Cara bertanya yang
baik:

```text
Yang ingin dicapai : diskon 10% untuk member
Yang diharapkan    : hitungDiskon(...) → 10000
Yang terjadi       : NaN, tanpa pesan error
Kode terkecil      : (5–15 baris yang masih memunculkan bug)
Yang sudah dicoba  : 1) cek pesanan.member → true
                     2) console.log(pesanan.total) → undefined
Pertanyaan         : apa lagi yang harus aku cek?
```

Menulis format ini sering membuat kamu menemukan jawabannya sendiri. Kalau bertanya ke
AI, minta **petunjuk**, bukan kode jadi.

## Kesalahan umum

- **Mengubah kode secara acak** sampai "kebetulan" jalan. Kamu tidak belajar apa-apa,
  dan bug-nya bisa muncul lagi di tempat lain.
- **Mengabaikan pesan error** dan langsung menyalinnya ke AI tanpa membaca.
- **Memperbaiki gejala** dengan `|| 0`, `try/catch` kosong, atau `if` khusus untuk satu
  kasus.
- **Tidak bisa memunculkan bug lagi**, tapi tetap mengubah kode.

## Ringkasan

- Masalah baru: pahami → rencanakan → jalankan sedikit-sedikit → periksa.
- Debugging: munculkan lagi → baca petunjuk → persempit → dua dugaan → perbaiki satu
  hal → cegah terulang.
- Perbaiki penyebab, bukan gejala.
- Catat setiap bug yang menarik di jurnal; itu bahan cerita interview.

## Lanjut

- Praktik debugging di browser: [tutorial Chrome DevTools](../../../../level-1-dasar-web/tutorial/05-debug-chrome-devtools.md).
- Praktik menangani data rusak: [soal logika 17, ringkas log](../../../../modul-logika-problem-solving/soal/17-ringkas-log.md)
  dan [soal 18, validasi pendaftaran](../../../../modul-logika-problem-solving/soal/18-validasi-pendaftaran.md).
- Topik berikutnya: [Hal wajib dalam programming](../04-hal-wajib-programming/teori.md).
