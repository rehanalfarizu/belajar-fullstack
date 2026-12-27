# Bab 10 · Bertahan saat bagian lain gagal

**Setelah bab ini kamu bisa** membuat program tetap terkendali saat jaringan lambat,
sensor sibuk, atau layanan lain mati.

## Masalahnya

Di laptop, semua bagian selalu menjawab. Di dunia nyata, Wi-Fi putus dan database
kadang sibuk. Tanpa batas waktu, satu bagian yang macet membuat bagian lain ikut
menunggu sampai semuanya berhenti.

## Gambaran

```text
panggil ─► menjawab sebelum batas waktu? ── ya ──► pakai hasilnya
                  │ tidak
                  ▼
           gangguan sementara? ── tidak ──► laporkan galat
                  │ ya
                  ▼
           percobaan masih ada? ── tidak ─► laporkan galat
                  │ ya
                  ▼
           tunggu 100, 200, 400 ms ─► panggil lagi
```

## Istilah

| Istilah | Arti sederhana |
|---|---|
| *Timeout* | Batas waktu menunggu |
| *Retry* | Mencoba lagi |
| *Backoff* | Jeda yang makin panjang di antara percobaan |
| *Jitter* | Sedikit jeda acak supaya banyak perangkat tidak mencoba bersamaan |
| Idempoten | Dikerjakan dua kali, hasilnya sama seperti sekali |
| Titik gagal tunggal | Satu bagian yang kalau mati membuat semuanya mati |

## Contoh lengkap

```js
let calls = 0;
async function readSensor() {
  calls += 1;
  if (calls < 3) throw new Error("sensor sibuk");
  return 25;
}

for (let attempt = 1; attempt <= 3; attempt += 1) {
  try {
    console.log(`Percobaan ${attempt}: ${await readSensor()} derajat`);
    break;
  } catch (error) {
    console.log(`Percobaan ${attempt}: ${error.message}`);
  }
}
```

Hasilnya:

```text
Percobaan 1: sensor sibuk
Percobaan 2: sensor sibuk
Percobaan 3: 25 derajat
```

Contoh ini mencoba lagi **tanpa jeda**. Kalau sensor sibuk karena terlalu banyak
permintaan, cara ini memperburuk keadaan. Latihanmu menambahkan jeda.

## Kapan boleh mencoba lagi

| Keadaan | Coba lagi? | Alasan |
|---|---|---|
| Batas waktu habis, status 503 | Ya | Mungkin sementara |
| Status 400, data salah | Tidak | Data yang sama akan ditolak lagi |
| Status 401 atau 403 | Tidak | Hak akses tidak berubah karena diulang |
| Membayar atau menambah stok | Hanya kalau idempoten | Permintaan pertama mungkin sebenarnya berhasil |

Baris terakhir sering terlupa. Batas waktu habis berarti **kamu tidak tahu** apakah
pekerjaannya selesai. Bab 11 menunjukkan cara membuatnya aman.

## Saat gagal, buka atau tutup?

Tentukan sikap program ketika pemeriksaannya sendiri rusak. Untuk hak akses, pilih
**gagal tertutup**: kalau tidak bisa memeriksa, tolak. Untuk tampilan suhu, menampilkan
data terakhir dengan keterangan "data 5 menit lalu" lebih berguna daripada layar kosong.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Server pulih lalu langsung jatuh lagi | Semua perangkat mencoba bersamaan. Tambahkan jitter |
| Galat hilang tanpa jejak | `catch` kosong. Catat atau lempar lagi |
| Program tidak selesai walau hasilnya sudah ada | Timer tidak dihapus |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` dan salin [contoh](contoh.mjs) di atas
ke dalamnya. Jalankan dari folder utama repo:

```powershell
node progress/workspace/praktik/coba.mjs
```

Ubah **satu baris percobaan** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan
kodenya sebelum mencoba yang berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `calls < 3` menjadi `calls < 9` | Apa yang terjadi setelah percobaan ketiga? |
| 2. Hapus baris `break;` | Berapa kali sensor dibaca? |
| 3. Ganti `calls < 3` menjadi `calls < 1` | Apakah masih ada percobaan ulang? |

<details>
<summary>Hasil percobaan</summary>

1. Program selesai tanpa hasil dan tanpa laporan. Kegagalan terakhir harus dilempar supaya pemanggil tahu.
2. Tetap tiga kali di sini. Kalau berhasil di percobaan pertama, dua pembacaan berikutnya percuma.
3. Tidak. Berhasil di percobaan pertama, lalu `break` menghentikan perulangan.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Batas waktu habis saat mengirim pesanan. Bolehkah langsung dikirim ulang?

<details>
<summary>Jawaban</summary>

Belum tentu. Pesanan pertama mungkin sudah masuk, hanya jawabannya yang hilang.
Kirim ulang dengan ID pesanan yang sama supaya server bisa mengenali pengulangan.

</details>

Lanjut ke [latihan](latihan.md).
