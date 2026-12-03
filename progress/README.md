# Kemajuan dan bukti belajar

Jalankan dari folder utama repositori.

```bash
npm run belajar
npm run belajar -- daftar
npm run belajar -- pilih perulangan
npm run belajar -- riwayat
```

Perintah `pilih` menyimpan titik untuk melanjutkan sesi. Untuk mencatat hasil,
pakai format berikut dan ganti teks dengan bukti yang benar-benar kamu punya.

```bash
npm run belajar -- catat perulangan 3 "Mengubah batas for dan memprediksi tiga putaran" "Akumulator untuk daftar kosong" "Sempat memakai <= pada panjang array"
```

Argumen setelah bukti bersifat pilihan. Argumen pertama mencatat konsep yang
perlu diulang, argumen kedua mencatat galat atau kesalahan penalaran.
Bukti yang baik menyebut berkas, perintah, hasil, atau keputusan yang bisa
diperiksa sesi berikutnya. Jika belum paham, catat upaya sesuai tingkatnya.

| Tingkat | Bukti kemampuan |
|---|---|
| 0 | Belum diperkenalkan atau belum ada bukti dalam catatan |
| 1 | Menjelaskan inti konsep dengan satu contoh |
| 2 | Membaca contoh dan memprediksi keluaran beserta alasannya |
| 3 | Mengubah contoh untuk memenuhi kebutuhan berbeda dan memeriksa hasilnya |
| 4 | Menerapkan sendiri dari berkas kosong dan lulus pemeriksaan kegiatan |
| 5 | Mencari akar galat, memperbaiki, dan membuktikan perbaikan dengan uji |
| 6 | Membandingkan pilihan desain dengan bukti dan dapat mempertahankan keputusan |

Bukti terbaru untuk setiap ID menjadi tingkat yang dibaca oleh perintah
`status`. Sebelum mencatat tingkat 4 ke atas, penuhi prasyarat, simpan bukti
per aspek, dan lewatkan uji praktik jika paketnya tersedia. Tutor tetap
memeriksa penjelasan serta cara bantuan berdasarkan percobaan.

## Catat bukti per aspek

```bash
npm run belajar -- bukti komputer prediksi mandiri "Menebak dua keluaran dengan dan tanpa argumen. Tabel ada di jurnal."
```

| Aspek | Bukti yang disimpan |
|---|---|
| `teori` | Penjelasan konsep dan contoh sendiri |
| `baca-kode` | Tabel telusur dan urutan eksekusi |
| `prediksi` | Tebakan yang dicatat sebelum eksekusi |
| `kode-mandiri` | Berkas implementasi yang ditulis tanpa bantuan solusi |
| `debugging` | Gejala, dugaan, perbaikan, dan hasilnya |
| `pengujian` | Perintah, kasus tepi, serta keluaran uji |
| `refaktor` | Perubahan struktur dan bukti perilaku tetap sama |
| `keamanan` | Batas masukan atau akses yang relevan dan cara memeriksanya |
| `nalar` | Alasan keputusan dan bukti menerapkan konsep pada tantangan berbeda |
| `proyek` | Implementasi dan demonstrasi pencapaian proyek |

`mandiri` berarti mengerjakan tanpa video walkthrough atau petunjuk jawaban.
`petunjuk` berarti menggunakan konsep, dekomposisi, atau pseudocode.
`parsial` berarti menggunakan potongan implementasi. `penuh` berarti
menggunakan solusi lengkap. `belum` menandai aspek yang perlu diulang.
Untuk memenuhi ambang, kode mandiri memerlukan `mandiri`. Aspek lain
memerlukan `mandiri` atau `petunjuk`, dengan aspek `proyek` khusus proyek.
Uji tiap tahap dengan `npm run belajar -- uji ID TAHAP`.

Setiap pilihan dan bukti ditambahkan sebagai satu baris JSON di `sesi.jsonl`.
Perintah praktik menyimpan kode di `workspace/praktik/ID/` dan melindungi
jawaban dari penimpaan saat kamu membuka kembali kegiatan.
Git mengabaikan berkas itu karena catatan belajar dapat memuat informasi pribadi.
Sesi Codex lain yang membuka repositori yang sama dapat membacanya. Gunakan
[jurnal lama](workspace/JURNAL.md) untuk refleksi yang lebih panjang.
