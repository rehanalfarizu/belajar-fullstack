# Soal Teori: Computational Thinking

Kerjakan **di kertas**, tanpa membuka [teori](teori.md). Setelah semua selesai, baru
cocokkan dengan [kunci jawaban](kunci-jawaban.md). Jawaban yang salah itu wajar; tulis
di jurnal bagian mana yang belum kamu pahami.

---

## Soal 1: Pilar mana?

Pasangkan setiap kegiatan dengan pilar yang paling cocok: **dekomposisi**,
**pengenalan pola**, **abstraksi**, atau **algoritma**.

a. Menyadari bahwa "cari produk stok habis" dan "cari pesanan belum dibayar" sama-sama
   "cek satu per satu lalu simpan yang cocok".
b. Untuk menghitung ongkir, hanya mengambil berat paket dan kota tujuan dari data pesanan.
c. Memecah "aplikasi kasir" menjadi: input barang, hitung subtotal, hitung diskon,
   hitung pajak, cetak struk.
d. Menulis langkah 1 sampai 6 untuk menghitung diskon dengan urutan yang pasti.

## Soal 2: Dekomposisi

Pecah masalah ini menjadi minimal **lima** bagian kecil:

> Aplikasi pemesanan tiket bioskop online.

## Soal 3: Abstraksi

Data yang tersedia tentang sebuah kendaraan di parkiran mal: nomor plat, merek, warna,
nama pemilik, jam masuk, jam keluar, jenis kendaraan (motor/mobil), lantai parkir.

Data mana saja yang **benar-benar dibutuhkan** untuk menghitung biaya parkir? Jelaskan
kenapa yang lain tidak dibutuhkan.

## Soal 4: Tulis pseudocode

Aturan tarif parkir mobil:

- Durasi dihitung per jam, **dibulatkan ke atas** (61 menit dihitung 2 jam).
- 2 jam pertama: Rp3.000 (total, bukan per jam).
- Setiap jam berikutnya: tambah Rp2.000.
- Tarif maksimal per hari: Rp20.000.
- Durasi selalu minimal 1 menit dan maksimal 1.440 menit (satu hari).

Tulis pseudocode untuk menghitung tarif dari durasi dalam **menit**.

## Soal 5: Hitung manual

Pakai aturan Soal 4. Berapa tarifnya untuk durasi berikut?

| Durasi | Tarif |
|---|---|
| 45 menit | ? |
| 121 menit | ? |
| 600 menit | ? |
| 601 menit | ? |

## Soal 6: Kasus tepi

Sebutkan minimal **tiga** kasus tepi untuk soal tarif parkir, dan apa yang seharusnya
terjadi pada masing-masing.

## Soal 7: Urutan pengecekan

Seorang teman menulis pseudocode nilai huruf seperti ini:

```text
kalau nilai >= 60: hasil = "C"
kalau tidak, kalau nilai >= 70: hasil = "B"
kalau tidak, kalau nilai >= 80: hasil = "A"
kalau tidak: hasil = "D"
```

a. Berapa hasilnya untuk nilai 90?
b. Untuk nilai berapa saja pseudocode ini memberi hasil yang benar?
c. Perbaiki pseudocode-nya.

## Soal 8: Telusuri pseudocode

```text
total = 0
untuk i dari 1 sampai 5:
    kalau i genap:
        total = total + (i × i)
tampilkan total
```

Berapa yang ditampilkan? Tulis nilai `i` dan `total` di setiap putaran dalam tabel.

## Soal 9: Jelaskan dengan kata sendiri

Dalam 3 sampai 5 kalimat, jelaskan ke adik tingkat kenapa menulis pseudocode sebelum
kode membuat kita lebih cepat selesai, bukan lebih lambat.
