# Penilaian keamanan defensif

**ID `audit-aman` · Prasyarat `api-perpustakaan` dan `pengujian`**

Gunakan API dan data sintetis milikmu. Pilih satu operasi yang membaca
atau mengubah data pengguna, lalu dokumentasikan aset yang dilindungi,
peran yang diizinkan, dan batas tempat keputusan dibuat.

| Kondisi | Bukti yang dicari |
|---|---|
| Pemilik berwenang | Operasi berhasil dan hasil sesuai kontrak |
| Peran atau kepemilikan tidak sesuai | Server menolak, data tetap utuh |
| Masukan rusak | Pesan publik dapat dipahami tanpa membocorkan data atau detail internal |
| Log aplikasi | Aktivitas dapat ditelusuri tanpa menyimpan rahasia |

1. Baca rute, pemeriksaan identitas, layanan, dan penyimpanan.
2. Buat uji untuk kondisi yang diizinkan dan kondisi yang harus ditolak.
   Jalankan melalui antarmuka uji aplikasi sendiri dengan akun sintetis.
3. Jika ada kendali yang hilang, perbaiki di bagian yang mengambil
   keputusan dan jalankan kembali uji yang relevan.
4. Catat dampak, perubahan, bukti sebelum dan sesudah, serta risiko
   yang perlu diuji pada rilis berikutnya.

Lulus ketika akses diuji pada lapisan yang memegang kewenangan dan
hasil uji membuktikan data tetap utuh untuk operasi yang ditolak.
Gunakan [rujukan keamanan](../docs/references/README.md#keamanan-dan-ai) untuk
mencocokkan jenis kendali yang kamu evaluasi.
