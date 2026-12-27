# Bab 11 · Antrean, pesan ganda, dan ukuran sistem

**Setelah bab ini kamu bisa** menampung lonjakan data, menangani pesan yang datang dua
kali, dan memilih arsitektur berdasarkan angka.

## Masalahnya

Dua puluh sensor mengirim data bersamaan tepat saat database sedang sibuk. Kalau setiap
kiriman langsung ditulis, sebagian hilang. Kalau pengirim mencoba lagi, sebagian
tercatat dua kali.

## Gambaran

```text
sensor ─► terima cepat ─► [ antrean ] ─► pekerja ─► database
              │                              │
              ├─ id sudah ada → "duplikat"   └─ gagal → pesan tetap di antrean
              └─ antrean penuh → "penuh", pengirim menunggu
```

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Antrean (*queue*) | Tempat menunggu, diolah sesuai urutan |
| Pekerja (*worker*) | Bagian yang mengambil dan mengolah isi antrean |
| Paling sedikit sekali | Pesan dijamin sampai, tetapi bisa ganda |
| *Backpressure* | Penerima memberi tahu pengirim supaya melambat |
| *Publish/subscribe* | Pengirim menyebut topik, siapa pun yang berlangganan menerima |

MQTT, yang nanti dipakai ESP32, memakai publish/subscribe. Pada MQTT, *QoS 1* berarti
paling sedikit sekali. Jadi pesan ganda adalah keadaan normal yang harus kamu tangani.

## Contoh lengkap

```js
let stock = 10;
const processed = new Set();

function takeUnsafe() {
  stock -= 1;
}
function takeSafe(message) {
  if (processed.has(message.id)) return;
  processed.add(message.id);
  stock -= 1;
}

const message = { id: "pesan-1" };

takeUnsafe(message);
takeUnsafe(message);
console.log("Tanpa pemeriksaan id :", stock);

stock = 10;
takeSafe(message);
takeSafe(message);
console.log("Dengan pemeriksaan id:", stock);
```

Hasilnya:

```text
Tanpa pemeriksaan id : 8
Dengan pemeriksaan id: 9
```

Pesan yang sama datang dua kali. Dengan mengingat `id`, stok hanya berkurang sekali.
Inilah arti **idempoten**.

Mengirim "stok sekarang 9" juga idempoten, sedangkan "kurangi satu" tidak. Kadang
mengubah bentuk pesan lebih mudah daripada mengingat semua ID.

## Satu aplikasi atau banyak layanan

| | Monolit modular | Microservices |
|---|---|---|
| Bentuk | Satu program, beberapa modul berbatas jelas | Banyak program yang berbicara lewat jaringan |
| Didapat | Mudah dijalankan dan dilacak | Bagian bisa dirilis dan diperbesar terpisah |
| Dibayar | Seluruh aplikasi dirilis bersama | Jaringan bisa gagal, data tersebar, operasi lebih rumit |
| Cocok untuk | Tim kecil, produk baru | Beberapa tim dengan kebutuhan berbeda |

Mulai dari monolit modular. Batas modul yang jelas dari bab 02 membuatnya bisa dipecah
nanti kalau memang perlu.

## Hitung sebelum memilih

Dua puluh sensor, satu kiriman setiap 10 detik, 100 byte per baris:

```text
20 ÷ 10                       = 2 pesan per detik
2 × 86.400 detik              = 172.800 baris per hari
172.800 × 100 byte            ≈ 17 MB per hari
17,28 MB × 365                ≈ 6,3 GB per tahun
```

Dua pesan per detik ringan untuk satu database. Yang perlu dipikirkan justru
penyimpanan: berapa lama data rinci disimpan, dan kapan diringkas menjadi rata-rata per
jam?

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Memori terus naik | Antrean tanpa batas, atau daftar ID tidak pernah dibersihkan |
| Pesan hilang saat database mati | Pesan dihapus dari antrean sebelum selesai diolah |
| Memilih microservices untuk 2 pesan per detik | Belum menghitung |

Antrean di memori hilang saat program mati. Untuk data yang penting, simpan antrean di
database atau pakai perantara pesan yang menyimpannya.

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
| 1. Hapus baris `processed.add(message.id);` | Apakah pesan ganda masih dikenali? |
| 2. Ganti `takeSafe(message)` kedua menjadi `takeSafe({ id: "pesan-2" })` | Apakah pesan kedua ditolak? |

<details>
<summary>Hasil percobaan</summary>

1. Tidak. Hasilnya kembali 8 karena ID tidak pernah dicatat.
2. Tidak. ID berbeda berarti pesan berbeda, jadi stok menjadi 8.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Antrean penuh dan `submit` menjawab `"penuh"`. Mengapa ID-nya tidak boleh diingat?

<details>
<summary>Jawaban</summary>

Pesannya belum disimpan. Kalau ID-nya diingat, percobaan berikutnya dianggap duplikat,
lalu data itu hilang selamanya.

</details>

Lanjut ke [latihan](latihan.md).
