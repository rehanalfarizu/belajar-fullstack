# Merancang Sistem: Dari Kebutuhan ke Diagram

> Waktu baca: 30 menit. Prasyarat: semua level sebelumnya, terutama
> [aplikasi di production](../../../../level-4-fullstack-integrasi/materi-teori/07-production-optimization/01-aplikasi-di-production/teori.md)
> dan [real-time](../../05-websocket-real-time/01-websocket-dan-socketio/teori.md). Perhitungan perkiraan
> di topik ini dicek dengan Python.

## Kenapa ini penting

Sampai sekarang kamu membangun satu aplikasi: satu server, satu database. Pertanyaan berikutnya:
bagaimana kalau penggunanya ribuan? Bagian mana yang pertama kali kewalahan? Apa yang terjadi kalau
database mati?

Untuk magang dan junior, kamu tidak diharapkan merancang sistem sebesar marketplace. Yang dinilai
adalah **cara berpikir**: bertanya dulu sebelum menggambar, memperkirakan dengan angka, menjelaskan
pilihan beserta kekurangannya, dan tidak menambah komponen yang tidak dibutuhkan.

## Analogi: merencanakan warung yang berkembang

Warung kecil cukup satu juru masak dan satu kasir. Saat ramai: tambah juru masak (server), siapkan
bahan yang sering dipesan lebih dulu (cache), buat antrean pesanan untuk pesanan katering yang tidak
perlu langsung jadi (queue), dan buka cabang (beberapa server di belakang pengatur antrean). Tapi
membuka cabang sebelum warung pertama ramai adalah pemborosan.

## 1. Langkah merancang

1. **Kebutuhan fungsional**: apa yang bisa dilakukan pengguna?
2. **Kebutuhan non-fungsional**: berapa pengguna, seberapa cepat, seberapa tahan gangguan, data apa
   yang sensitif?
3. **Perkiraan angka**: request per detik, ukuran data.
4. **Desain sederhana dulu**, lalu cari bagian yang akan kewalahan.
5. **Pilihan dan kekurangannya** (*trade-off*).

## 2. Contoh: sistem peminjaman perpustakaan kampus

**Fungsional**: mencari buku, meminjam, mengembalikan, melihat riwayat, notifikasi jatuh tempo,
petugas mengelola katalog.

**Non-fungsional**: 30.000 mahasiswa. Pencarian harus terasa cepat (< 500 ms). Satu eksemplar tidak
boleh dipinjam dua orang sekaligus. Data pribadi peminjam dilindungi.

### Perkiraan kasar

Anggap 30% mahasiswa aktif per hari, masing-masing 20 request:

| Perhitungan | Hasil |
|---|---|
| 30.000 × 0,3 × 20 | 180.000 request per hari |
| 180.000 ÷ 86.400 detik | sekitar **2 request per detik** rata-rata |
| Puncak: 40% request terjadi dalam 2 jam (awal semester) | sekitar **10 request per detik** |
| Pinjaman: 30.000 × 2 per bulan × 12 | 720.000 baris per tahun, sekitar 144 MB kalau 200 byte per baris |

Kesimpulan yang penting: **satu server dan satu database PostgreSQL sudah lebih dari cukup**. Tidak
perlu microservices, sharding, atau Kafka. Perkiraan seperti ini mencegah rancangan berlebihan, dan
pewawancara menghargai kesimpulan seperti itu.

### Desain sederhana

```
Browser ──► CDN (file frontend) 
   │
   └──────► API (Laravel/Express) ──► PostgreSQL
                    │
                    └──► Queue + worker ──► layanan email (pengingat jatuh tempo)
```

Bagian yang perlu perhatian khusus walaupun skalanya kecil:

- **Dua orang meminjam eksemplar terakhir bersamaan**: transaksi dengan kunci baris
  (`SELECT ... FOR UPDATE`) atau update bersyarat di database. Ini masalah kebenaran, bukan skala.
  Percobaan dengan PostgreSQL 16: 100 request bersamaan untuk 20 kursi. Cara naif (baca sisa, cek
  di aplikasi, lalu tambah) menerima **100** pendaftar. Dengan satu perintah
  `UPDATE ... SET terisi = terisi + 1 WHERE id = $1 AND terisi < kapasitas`, tepat **20** yang
  diterima.
- **Pengingat ribuan email setiap pagi**: dikerjakan worker di latar belakang lewat queue, bukan di
  dalam request pengguna.
- **Pencarian judul**: index yang tepat (atau full-text search PostgreSQL) sebelum memikirkan mesin
  pencari terpisah.

## 3. Komponen yang sering muncul

| Komponen | Fungsi | Kapan dibutuhkan |
|---|---|---|
| **Load balancer** | Membagi request ke beberapa server | Satu server tidak cukup, atau butuh tetap hidup saat satu server mati |
| **Cache** (Redis, memori) | Menyimpan hasil yang sering dibaca | Data sering dibaca, jarang berubah, dan query-nya berat |
| **Queue + worker** | Mengerjakan tugas di latar belakang | Email, laporan, pemrosesan gambar, apa pun yang tidak perlu ditunggu pengguna |
| **Object storage** (S3 dan sejenisnya) | Menyimpan file unggahan | File pengguna, supaya tidak tersimpan di disk server |
| **CDN** | Menyajikan file statis dari lokasi dekat pengguna | Frontend, gambar, unduhan |
| **Read replica** | Salinan database khusus baca | Bacaan jauh lebih banyak dari tulisan, dan database utama kewalahan |

## 4. Prinsip skala

### Server tanpa state (*stateless*)

Kalau session, file unggahan, atau hitungan rate limit disimpan di memori atau disk satu server,
menambah server kedua langsung bermasalah: pengguna yang login di server A dianggap belum login di
server B. Simpan state di tempat bersama (database, Redis, object storage), sehingga server mana pun
bisa melayani request mana pun.

### Vertikal dulu, horizontal kemudian

- **Vertikal**: server yang lebih besar (CPU, RAM). Sederhana, tapi ada batasnya.
- **Horizontal**: lebih banyak server. Butuh stateless dan load balancer.

### Cache-aside

```
1. Cari di cache.
2. Ada → kembalikan.
3. Tidak ada → ambil dari database, simpan ke cache dengan batas waktu, kembalikan.
4. Saat data diubah → hapus entri cache-nya.
```

Pertanyaan yang selalu harus dijawab: **berapa lama data boleh basi?** Jumlah stok buku boleh basi
30 detik di halaman katalog, tapi pemeriksaan stok saat meminjam harus selalu ke database.

## 5. Trade-off: tidak ada pilihan gratis

| Pilihan | Didapat | Dibayar |
|---|---|---|
| Cache | Lebih cepat, database lebih ringan | Data bisa basi, kode lebih rumit |
| Queue | Pengguna tidak menunggu, tahan lonjakan | Hasil tidak langsung, perlu pemantauan worker |
| Microservices | Tim besar bisa bekerja terpisah | Jaringan antar-layanan, debugging dan deploy jauh lebih rumit |
| Banyak server | Tahan saat satu mati | Harus stateless, biaya lebih besar |

Untuk tim kecil dan aplikasi portofolio, **monolit yang rapi** (satu aplikasi dengan modul yang
terpisah jelas) hampir selalu pilihan terbaik.

## 6. Menghadapi soal system design di interview

1. Ajukan pertanyaan: siapa pengguna, berapa banyak, fitur utama apa, apa yang paling penting
   (kecepatan, konsistensi, biaya)?
2. Ucapkan perkiraan angkamu dengan lantang.
3. Gambar desain paling sederhana yang memenuhi kebutuhan.
4. Tunjukkan bagian yang akan pertama kewalahan, dan apa langkah berikutnya kalau angka tumbuh
   10× atau 100×.
5. Sebutkan trade-off setiap pilihan. "Saya memilih X karena ..., kekurangannya ..." jauh lebih baik
   daripada daftar teknologi.

## Kesalahan umum

- Langsung menggambar microservices dan Kafka tanpa bertanya dan menghitung.
- Menyimpan session atau file unggahan di disk satu server, lalu menambah server.
- Cache tanpa batas waktu dan tanpa rencana menghapus data basi.
- Mengabaikan kebenaran data (eksemplar terakhir dipinjam dua orang) karena sibuk memikirkan skala.
- Menyebut teknologi tanpa bisa menjelaskan kenapa dan apa kekurangannya.

## Ringkasan

- Mulai dari kebutuhan fungsional dan non-fungsional, lalu perkirakan angka.
- Perkiraan sering menunjukkan bahwa desain sederhana sudah cukup.
- Komponen umum: load balancer, cache, queue, object storage, CDN, read replica. Masing-masing punya
  alasan dan biaya.
- Server stateless supaya bisa ditambah. Vertikal dulu, horizontal kemudian.
- Jelaskan trade-off setiap pilihan.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [06-latihan-system-design](../../../materi-praktikum/06-latihan-system-design/TUGAS.md).
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [observability dan reliability](../../07-observability-reliability/01-observability-dan-reliability/teori.md).
