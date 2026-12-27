# Batas modul, kontrak, dan keputusan desain

**ID `arsitektur` · Prasyarat `api-perpustakaan` · 45 menit**

Arsitektur mendeskripsikan tanggung jawab bagian sistem dan cara
bagian itu bekerja sama. Untuk memilih batas yang masuk akal, mulai dari
satu operasi pengguna. Dalam contoh ini anggota mengajukan peminjaman.

```text
permintaan HTTP → rute → layanan peminjaman → penyimpanan
                       ↖ hasil atau galat ↙
```

Rute menerjemahkan permintaan dan status HTTP. Layanan memutuskan apakah
peminjaman memenuhi aturan. Penyimpanan membaca dan menulis data.
Kontrak menjelaskan masukan, hasil, dan kegagalan yang harus tetap
konsisten saat salah satu komponen berubah.

## Telusuri implementasi

Buka [materi API perpustakaan](../06-backend/nodejs/bab-14-proyek-perpustakaan/materi.md),
lalu bandingkan
[layanan peminjaman](../06-backend/nodejs/bab-14-proyek-perpustakaan/kunci-kode/perpustakaan-api/src/peminjaman/peminjaman.service.mjs)
dengan
[penyimpanannya](../06-backend/nodejs/bab-14-proyek-perpustakaan/kunci-kode/perpustakaan-api/src/peminjaman/peminjaman.repository.mjs).
Temukan tempat aturan peminjaman diperiksa dan tempat data ditulis.

| Kejadian | Pertanyaan saat menelusuri |
|---|---|
| Masukan sampai ke server | Bagian mana yang mengenali bentuk permintaan dan identitas pengguna? |
| Permintaan diperiksa | Aturan mana yang tetap berlaku jika antarmuka HTTP diganti? |
| Data diubah | Perubahan apa saja yang harus berhasil bersama dalam satu transaksi? |
| Galat dikembalikan | Bagian mana yang menerjemahkan masalah menjadi status HTTP? |

## Tugas

1. Gambar alur peminjaman sah dan alur ketika stok habis. Tunjukkan di
   mana keputusan dibuat dan di mana perubahan data benar-benar terjadi.
2. Tulis satu catatan keputusan arsitektur. Catat konteks, pilihan
   menaruh aturan di rute atau layanan, dampak masing-masing, pilihanmu,
   dan uji untuk memeriksanya.
3. Jelaskan cara menguji aturan dengan penyimpanan uji. Tentukan pula
   aturan mana yang memerlukan pengujian dengan basis data sebenarnya.
4. Uji pemodelan dengan dua permintaan stok yang bertumpang tindih.
   Jelaskan invariannya, yaitu kondisi yang harus tetap benar setelah
   operasi apa pun. Gunakan data sintetis dan lingkungan lokal.

Jika aturan muncul di beberapa lapisan, cari sumber keputusan yang
digunakan semua jalur. Standar lulusnya adalah alur dapat ditelusuri, masalah
ditangani di lapisan yang berwenang, dan uji sesuai dengan batas yang dipilih.
Untuk latihan bertahap dengan uji otomatis, kerjakan bab 02, 10, dan 11 di
[modul keamanan dan arsitektur](../../labs/security/keamanan-arsitektur/README.md).
Lanjut ke [desain sistem](../../labs/systems/desain-sistem/README.md).
