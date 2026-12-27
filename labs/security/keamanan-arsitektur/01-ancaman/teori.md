# Bab 01 · Berpikir tentang ancaman

**Setelah bab ini kamu bisa** menentukan apa yang perlu dilindungi dan masalah mana
yang harus dikerjakan lebih dulu.

## Masalahnya

Kamu membuat pemantau suhu. Ada puluhan hal yang bisa salah, tetapi waktumu
terbatas. Tanpa urutan, kamu bisa menghabiskan seminggu untuk masalah kecil dan
melewatkan masalah besar.

## Gambaran

```text
   TIDAK DIPERCAYA          │ batas │         MILIK KITA
                            │       │
browser ───── permintaan ───┼──────►│ server ───► database
ESP32   ───── pesan suhu ───┼──────►│
API lain ──── jawaban ──────┼──────►│
                            │       │
                      periksa di sini
```

**Batas kepercayaan** adalah tempat data dari luar masuk ke bagian yang kita
kendalikan. Hampir semua bab berikutnya membahas pekerjaan di garis itu.

## Istilah

| Istilah | Arti sederhana | Contoh |
|---|---|---|
| Aset | Yang ingin dilindungi | Data suhu, akun, kunci Wi-Fi |
| Ancaman | Kejadian buruk yang mungkin terjadi | Orang mengirim suhu palsu |
| Celah | Kelemahan yang membuat ancaman berhasil | Server tidak memeriksa pengirim |
| Risiko | Kemungkinan × dampak | 2 × 3 = 6 |
| Kendali | Tindakan yang mengurangi risiko | Tanda tangan pada pesan |

Aset biasanya dilindungi dari tiga arah: **kerahasiaan** (siapa yang membaca),
**keutuhan** (siapa yang mengubah), dan **ketersediaan** (apakah bisa dipakai saat
dibutuhkan).

## Contoh lengkap

```js
const threats = [
  { name: "Orang lain membaca suhu kamar", likelihood: 2, impact: 1 },
  { name: "Orang lain mengirim suhu palsu", likelihood: 2, impact: 3 },
  { name: "Raspberry Pi mati listrik", likelihood: 3, impact: 2 },
  { name: "Kata sandi Wi-Fi bocor dari repo", likelihood: 3, impact: 3 },
];

const ordered = threats
  .map((threat) => ({ ...threat, score: threat.likelihood * threat.impact }))
  .sort((a, b) => b.score - a.score);

for (const { score, name } of ordered) {
  console.log(`${score} | ${name}`);
}
```

Hasilnya:

```text
9 | Kata sandi Wi-Fi bocor dari repo
6 | Orang lain mengirim suhu palsu
6 | Raspberry Pi mati listrik
2 | Orang lain membaca suhu kamar
```

Kerjakan dari angka terbesar. Skor bukan angka ilmiah. Gunanya adalah membuat kamu
membandingkan masalah dengan ukuran yang sama dan menuliskan alasannya.

## Menemukan ancaman dengan enam pertanyaan

Daftar ini dikenal sebagai **STRIDE**. Tanyakan pada setiap panah di gambar.

| Pertanyaan | Kendali yang dipelajari di |
|---|---|
| Bisakah seseorang menyamar? (*Spoofing*) | Bab 06, 07, 12 |
| Bisakah data diubah? (*Tampering*) | Bab 03, 04, 12 |
| Bisakah pelaku menyangkal perbuatannya? (*Repudiation*) | Bab 09 |
| Bisakah data bocor? (*Information disclosure*) | Bab 08, 09 |
| Bisakah layanan dibuat macet? (*Denial of service*) | Bab 03, 07, 10, 11 |
| Bisakah pengguna biasa mendapat hak lebih? (*Elevation of privilege*) | Bab 08 |

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| "Aplikasiku kecil, tidak akan diserang" | Banyak serangan dilakukan program otomatis yang mencoba semua alamat |
| Semua risiko diberi nilai tinggi | Tidak ada pembanding. Mulai dari dua risiko dan tentukan mana yang lebih buruk |
| Hanya memikirkan peretas | Listrik mati dan salah hapus juga merusak ketersediaan |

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
| 1. Ubah dampak "Raspberry Pi mati listrik" dari 2 menjadi 3 | Naik ke urutan berapa? |
| 2. Tukar menjadi `a.score - b.score` | Risiko mana yang muncul pertama? |
| 3. Ganti `*` menjadi `+` | Apakah jarak antar-risiko masih jelas? |

<details>
<summary>Hasil percobaan</summary>

1. Skornya menjadi 9 dan sejajar dengan masalah kata sandi Wi-Fi.
2. Urutannya terbalik, jadi risiko terkecil (2) muncul pertama.
3. Skornya menjadi 6, 5, 5, 3. Selisihnya mengecil, sehingga masalah besar kurang menonjol.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Data yang datang dari ESP32 buatanmu sendiri tetap harus diperiksa. Mengapa?

<details>
<summary>Jawaban</summary>

Server hanya melihat data yang masuk lewat jaringan. Program lain bisa mengirim data
dengan bentuk yang sama, dan sensor yang rusak bisa mengirim angka aneh. Server tidak
tahu bedanya kalau tidak memeriksa.

</details>

Lanjut ke [latihan](latihan.md).
