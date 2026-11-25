# Kunci Jawaban: Computational Thinking

Buka file ini **setelah** semua [soal teori](soal-teori.md) kamu jawab di kertas.
Untuk soal yang jawabannya berupa penjelasan, jawabanmu tidak harus sama persis.
Yang penting idenya sama.

---

## Soal 1

- a → **pengenalan pola** (dua masalah berbeda, bentuk penyelesaiannya sama)
- b → **abstraksi** (ambil data yang penting saja)
- c → **dekomposisi** (pecah besar jadi kecil)
- d → **algoritma** (langkah urut dan pasti)

## Soal 2

Contoh jawaban (boleh beda, asal tiap bagian bisa dikerjakan terpisah):

1. Menampilkan daftar film dan jadwal tayang.
2. Memilih film, jam tayang, dan studio.
3. Menampilkan denah kursi dan menandai kursi yang sudah terisi.
4. Memilih kursi dan mengunci sementara agar tidak dipesan orang lain.
5. Menghitung total harga (jumlah kursi × harga, plus biaya layanan).
6. Pembayaran.
7. Mengirim e-tiket (kode QR) ke pengguna.
8. Membatalkan kunci kursi kalau pembayaran tidak selesai dalam batas waktu.

Bagian 4 dan 8 sering terlupa, padahal di sinilah masalah nyata muncul: dua orang
memilih kursi yang sama di detik yang sama.

## Soal 3

Yang dibutuhkan: **jam masuk**, **jam keluar**, dan **jenis kendaraan** (karena tarif
motor dan mobil biasanya berbeda).

Plat, merek, warna, nama pemilik, dan lantai parkir tidak mengubah besar biaya. Data itu
berguna untuk keperluan lain (keamanan, mencari mobil), tapi tidak untuk soal ini.
Itulah abstraksi: yang diambil tergantung masalah yang sedang diselesaikan.

## Soal 4

```text
untuk menghitung tarif(menit):
    jam = bulatkan ke atas (menit / 60)
    kalau jam <= 2:
        kembalikan 3000
    biaya = 3000 + (jam - 2) × 2000
    kalau biaya > 20000:
        biaya = 20000
    kembalikan biaya
```

Versi JavaScript-nya, kalau ingin mencoba nanti:

```javascript
function tarifParkir(menit) {
  const jam = Math.ceil(menit / 60);
  if (jam <= 2) return 3000;
  return Math.min(3000 + (jam - 2) * 2000, 20000);
}
```

## Soal 5

| Durasi | Jam (dibulatkan ke atas) | Tarif |
|---|---|---|
| 45 menit | 1 | Rp3.000 |
| 121 menit | 3 | 3.000 + 1 × 2.000 = **Rp5.000** |
| 600 menit | 10 | 3.000 + 8 × 2.000 = **Rp19.000** |
| 601 menit | 11 | 3.000 + 9 × 2.000 = 21.000 → dibatasi **Rp20.000** |

Kalau jawabanmu untuk 121 menit adalah Rp3.000, kemungkinan kamu lupa membulatkan ke atas.

## Soal 6

Contoh kasus tepi:

- **Tepat 120 menit** → 2 jam → Rp3.000. Tepat 121 menit → 3 jam → Rp5.000.
- **Tepat 60 menit** → 1 jam, bukan 2.
- **Durasi yang membuat biaya tepat Rp20.000 atau lebih** → harus berhenti di Rp20.000.
- **1 menit** → tetap Rp3.000 (tidak ada parkir gratis di soal ini).
- **Lebih dari 1.440 menit** → soal bilang tidak mungkin, tapi di dunia nyata mobil bisa
  menginap. Aturannya harus ditanyakan ke pemilik bisnis, bukan ditebak.

Poin terakhir penting: kalau aturan tidak ada di soal, **tanyakan**. Di dunia kerja, ini
yang membedakan developer yang teliti dari yang asal jalan.

## Soal 7

a. Nilai 90 → **"C"**. Syarat pertama (`>= 60`) sudah benar untuk 90, jadi pengecekan
   berhenti di situ.

b. Hanya benar untuk nilai **di bawah 70**: nilai 60–69 menghasilkan "C" (benar) dan
   nilai di bawah 60 menghasilkan "D" (benar). Nilai 70 ke atas selalu salah jadi "C".

c. Cek dari syarat yang paling ketat dulu:

```text
kalau nilai >= 80: hasil = "A"
kalau tidak, kalau nilai >= 70: hasil = "B"
kalau tidak, kalau nilai >= 60: hasil = "C"
kalau tidak: hasil = "D"
```

## Soal 8

| Putaran | i | i genap? | total |
|---|---|---|---|
| awal | | | 0 |
| 1 | 1 | tidak | 0 |
| 2 | 2 | ya | 0 + 4 = 4 |
| 3 | 3 | tidak | 4 |
| 4 | 4 | ya | 4 + 16 = 20 |
| 5 | 5 | tidak | 20 |

Yang ditampilkan: **20**.

## Soal 9

Contoh jawaban:

> Kalau langsung ngoding, kita memikirkan dua hal sekaligus: langkah penyelesaian dan
> aturan bahasa pemrograman. Pseudocode memisahkan keduanya. Kita selesaikan logikanya
> dulu dengan bahasa sehari-hari, jadi kesalahan seperti urutan pengecekan atau kasus
> tepi sudah ketahuan sebelum ada kode. Setelah itu menulis kode tinggal menerjemahkan,
> dan waktu yang habis untuk bingung dan menghapus kode jadi jauh lebih sedikit.
