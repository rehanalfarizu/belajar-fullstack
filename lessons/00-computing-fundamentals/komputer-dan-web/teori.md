# Cara Kerja Komputer dan Web: Yang Terjadi di Balik Kode

> Waktu baca: 25 menit. Prasyarat: tidak ada. Contoh kode dijalankan dengan Node 22.

## Kenapa ini penting

Kamu bisa membuat website tanpa tahu cara kerja komputer, sampai muncul bug yang aneh:
`0.1 + 0.2` tidak sama dengan `0.3`, nama berhuruf "é" melebihi batas panjang kolom database,
halaman lambat padahal kodenya "cuma satu baris", atau situs tidak bisa dibuka karena "DNS". Memahami
dasarnya membuat bug seperti ini tidak lagi terasa seperti sihir.

## Analogi: dapur restoran

- **CPU** adalah koki: mengerjakan instruksi satu per satu, sangat cepat.
- **RAM (memori)** adalah meja kerja: cepat dijangkau, tapi terbatas, dan dikosongkan saat restoran
  tutup (komputer mati).
- **Disk (SSD)** adalah gudang: besar dan tahan lama, tapi lebih lambat diambil.
- **Program** adalah resep. **Proses** adalah resep yang sedang dimasak.
- **Jaringan** adalah kurir yang mengantar pesanan antarrestoran.

## 1. Semua data adalah bit

Komputer hanya menyimpan 0 dan 1. Angka, teks, dan gambar adalah cara menafsirkan kumpulan bit.

```js
(25).toString(2);       // "11001"
parseInt("11001", 2);   // 25
```

### Angka desimal tidak selalu tepat

```js
0.1 + 0.2;              // 0.30000000000000004
0.1 + 0.2 === 0.3;      // false
```

Pecahan seperti 0.1 tidak bisa disimpan persis dalam biner, sama seperti 1/3 tidak bisa ditulis
persis dalam desimal (0,333...). Akibatnya untuk aplikasi: **simpan uang sebagai bilangan bulat**
dalam satuan terkecil (rupiah, atau sen untuk dolar), bukan pecahan.

Angka bulat di JavaScript juga punya batas aman:

```js
Number.MAX_SAFE_INTEGER;   // 9007199254740991
2 ** 53 + 1 === 2 ** 53;   // true (angkanya sudah tidak bisa dibedakan)
```

Karena itu id yang sangat besar dari database sering dikirim sebagai teks di JSON.

### Teks: karakter tidak sama dengan byte

Teks disimpan dalam encoding **UTF-8**. Satu karakter bisa memakan 1 sampai 4 byte. Hasil percobaan:

| Karakter | `.length` di JavaScript | Byte UTF-8 |
|---|---|---|
| `A` | 1 | 1 |
| `é` | 1 | 2 |
| `😀` | 2 | 4 |

Batas "maksimal 255" bisa berarti karakter atau byte, tergantung sistemnya. Kalau nama dengan emoji
atau huruf beraksen terpotong aneh, inilah penyebabnya.

## 2. Program, proses, dan memori

- Saat kamu menjalankan `node server.js`, sistem operasi membuat **proses**: program yang sedang
  berjalan, dengan memorinya sendiri.
- Variabel tinggal di **RAM**. Saat proses berhenti (crash, restart, deploy), semua isinya hilang.
  Data yang harus bertahan disimpan di **disk**: file atau database.
- Satu proses tidak bisa membaca memori proses lain. Kalau server berjalan di dua proses, variabel
  `let pengunjung = 0` di keduanya adalah dua angka yang berbeda.

Pelajaran praktis: jangan menyimpan data penting di variabel server. Rate limit atau keranjang yang
disimpan di memori akan hilang saat server restart.

## 3. Dari mengetik URL sampai halaman tampil

```
1. Kamu mengetik https://perpus.contoh.id/buku
2. DNS:      "perpus.contoh.id itu alamat IP-nya berapa?" → 203.0.113.10
3. TCP+TLS:  browser membuka koneksi ke 203.0.113.10 port 443 dan menyepakati enkripsi (HTTPS)
4. HTTP:     browser mengirim  GET /buku  beserta header (cookie, bahasa, dll.)
5. Server:   menjalankan kodemu, mungkin bertanya ke database
6. HTTP:     server menjawab  200 OK  + HTML/JSON
7. Browser:  membaca HTML, mengunduh CSS/JS/gambar (request-request baru), lalu menggambar halaman
```

| Istilah | Analogi | Contoh |
|---|---|---|
| IP address | Nomor rumah | `203.0.113.10` |
| DNS | Buku telepon: nama → nomor | `perpus.contoh.id` → IP |
| Port | Nomor pintu di rumah itu | 443 (HTTPS), 80 (HTTP), 5432 (PostgreSQL) |
| HTTP | Bahasa percakapan browser dan server | `GET /buku` → `200 OK` |
| HTTPS | HTTP di dalam amplop tersegel | Tidak bisa diintip di Wi-Fi publik |

`localhost` (`127.0.0.1`) berarti "komputer ini sendiri". Server yang berjalan di `localhost:3000`
di laptopmu tidak bisa dibuka dari HP temanmu.

Ketika ada error, langkah ini membantu menebak lokasinya: "situs tidak ditemukan" (DNS), "koneksi
ditolak" (server tidak berjalan atau port salah), "500" (kodemu error), atau "404" (URL tidak ada di
server).

## 4. Struktur data dan kecepatan

Cara menyimpan data menentukan seberapa cepat data itu dicari. Percobaan: mencari 20.000 NIM di
daftar 20.000 NIM.

| Cara | Waktu |
|---|---|
| `array.includes(nim)` di dalam perulangan | sekitar 470 ms |
| `Set` lalu `set.has(nim)` | sekitar 6 ms |

Hasil pencariannya sama persis. Bedanya, `includes` memeriksa satu per satu dari awal setiap kali,
sedangkan `Set` langsung tahu letaknya.

Cara bicara tentang ini disebut **Big-O**, yaitu bagaimana pekerjaan bertambah saat data bertambah:

| Notasi | Arti | Contoh |
|---|---|---|
| O(1) | Tetap, berapa pun datanya | `set.has(x)`, `obj[key]`, `arr[5]` |
| O(n) | Sebanding dengan jumlah data | `arr.includes(x)`, satu perulangan |
| O(n²) | Data dua kali lipat, kerja empat kali lipat | Perulangan di dalam perulangan |

Perulangan bersarang dengan 1.000 data = 1.000.000 langkah. Dengan 100.000 data = 10 miliar langkah.
Kode yang cepat saat diuji dengan 10 data bisa sangat lambat dengan data sungguhan.

| Struktur | Cocok untuk |
|---|---|
| Array | Daftar berurutan, ditampilkan atau diolah satu per satu |
| Object / `Map` | Mencari berdasarkan kunci (id → data) |
| `Set` | Mengecek "sudah ada atau belum", menghapus duplikat |

Database punya konsep yang sama: **index** pada kolom membuat pencarian tidak perlu memeriksa semua
baris.

## Kesalahan umum

- Menyimpan uang sebagai pecahan.
- Menganggap `.length` sama dengan jumlah byte.
- Menyimpan data penting di variabel server.
- Mencari di array besar dalam perulangan, padahal bisa memakai `Set` atau `Map`.
- Menyerah saat melihat error jaringan, padahal pesannya menunjuk tahap mana yang gagal.

## Ringkasan

- Semua data adalah bit. Pecahan biner tidak tepat, jadi uang disimpan sebagai bilangan bulat.
- UTF-8: satu karakter bisa 1–4 byte.
- Proses punya memori sendiri yang hilang saat berhenti. Data permanen disimpan di disk/database.
- URL → DNS → koneksi → HTTP request → server → response → browser menggambar.
- Struktur data menentukan kecepatan. O(n²) cepat terasa saat data membesar.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Referensi ringkas: [01-computer-science-fundamental.md](../../../docs/computer-science/dasar-ilmu-komputer.md).
- Topik berikutnya: [prinsip software engineering](../../08-software-engineering/prinsip/02-prinsip-software-engineering/teori.md).
