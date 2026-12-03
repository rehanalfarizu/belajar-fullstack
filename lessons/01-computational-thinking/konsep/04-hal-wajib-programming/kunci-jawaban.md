# Kunci Jawaban: Hal Wajib dalam Programming

Output kode di sini sudah dicek dengan Node.js 22 dan PHP 8.3.

---

## Soal 1

Contoh:

- **Input**: lokasi jemput dan tujuan, jenis layanan (motor/mobil), metode bayar, kode promo.
- **Proses**: menghitung jarak dan tarif, menerapkan promo, mencari pengemudi terdekat
  yang sedang aktif.
- **Output**: estimasi harga di layar, notifikasi ke pengemudi, data pesanan tersimpan
  di database.

## Soal 2

a. Angka (`number` / `int`). Di aplikasi nyata, uang sering disimpan sebagai bilangan
   bulat rupiah untuk menghindari kesalahan pecahan.
b. Teks (`string`).
c. Benar/salah (`boolean`).
d. Daftar (array), misalnya `["A5", "A6"]`.
e. Data berlabel (object di JS, array asosiatif di PHP): `{ nim, nama, ipk }`.
f. **Teks**. Nomor HP tidak dihitung, dan kalau disimpan sebagai angka, angka 0 di depan
   hilang (`081...` jadi `81...`). Aturan praktis: kalau tidak akan dijumlah atau
   dikalikan, simpan sebagai teks. Sama untuk NIM, kode pos, dan nomor rekening.

## Soal 3

```text
JavaScript:
"5" + 3    → 53     (teks digabung)
5 === "5"  → false  (tipe berbeda)
5 == "5"   → true   (tipe disamakan dulu)

PHP:
"5" + 3    → 8      (+ selalu menjumlahkan)
"5" . 3    → 53     (titik untuk menggabungkan)
```

## Soal 4

a. `for...of` / `foreach`: mengolah setiap isi daftar.
b. `for` dengan penghitung dari 1 sampai 50.
c. `while`: tidak tahu berapa kali, tahunya "sampai password benar".
d. `for` dengan penghitung yang melangkah 4: mulai 2000, `i <= 2030`, `i += 4`.

## Soal 5

`n` = **4**. Nilai `i` di setiap putaran: 0, 3, 6, 9. Saat `i` menjadi 12, syarat
`i < 10` salah, perulangan berhenti.

## Soal 6

a. Output: `3 160000`. Saldo: 100.000 → 120.000 → 140.000 → 160.000. Setelah bulan ke-3,
   160.000 tidak lagi kurang dari 150.000, perulangan berhenti.

b. Saldo tidak pernah berubah, syarat `saldo < 150000` selalu benar, dan program **tidak
   pernah berhenti** (perulangan tak berujung). Program terlihat "macet" dan harus
   dihentikan dengan `Ctrl` + `C`.

## Soal 7

a. `pesanan.pelanggan.nama` → `"Rina"`
b. `pesanan.items[1].nama` → `"Roti"` (index dimulai dari 0)
c. `pesanan.items.length` → `2`
d. `undefined`, karena hanya ada index 0 dan 1. Kalau langsung ditulis
   `pesanan.items[2].nama`, hasilnya error `Cannot read properties of undefined`.
e. `$pesanan["items"][1]["nama"]`

## Soal 8

Masalahnya:

1. Nama tidak jelas: `proses`, `k`, `t`, `b`.
2. Satu fungsi mengerjakan tiga tugas: menghitung subtotal, menghitung pajak, dan mencetak.
3. Tidak ada `return`, jadi hasil hitungannya tidak bisa dipakai di tempat lain (misalnya
   untuk dikirim ke API atau diuji).
4. Angka `0.11` muncul tanpa nama. Pembaca harus menebak bahwa itu tarif pajak 11%.

Usulan pembagian:

- `hitungSubtotal(keranjang)`: mengembalikan jumlah harga × jumlah.
- `hitungPajak(subtotal)`: mengembalikan `subtotal * TARIF_PAJAK`, dengan
  `const TARIF_PAJAK = 0.11`.
- `cetakRingkasan(subtotal, pajak)`: hanya menampilkan.

Pola ini sama dengan latihan [refactor kasir](../../../../labs/fundamentals/rekayasa/02-latihan-kode-rapi/soal/01-refactor-kasir.md).

## Soal 9

**Tidak sama.** Di JavaScript, teks `"0"` dianggap benar, jadi pesan tampil. Di PHP,
teks `"0"` dianggap salah, jadi pesan **tidak** tampil.

Kondisi yang lebih jelas, tidak bergantung pada aturan "dianggap salah":

```javascript
if (kode !== "") { /* ... */ }
```

```php
if ($kode !== "") { /* ... */ }
```

Pelajarannya: saat memindahkan kode antarbahasa, konsepnya sama, tapi detail perilakunya
harus dicek di dokumentasi.

## Soal 10

Contoh jawaban:

> `Infinity` adalah nilai yang tidak masuk akal untuk aplikasi, misalnya harga per orang
> atau rata-rata nilai. Kalau dibiarkan, nilai itu ikut tersimpan ke database atau
> tampil ke pengguna, dan baru ketahuan jauh kemudian. Error dengan pesan jelas
> menghentikan proses tepat di sumber masalahnya, dan memberi tahu apa yang salah.
