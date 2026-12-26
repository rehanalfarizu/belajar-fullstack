# Teori — Menggabungkan semuanya pada soal baru

**Setelah membaca ini kamu bisa** menghadapi soal yang belum pernah kamu lihat dengan
urutan kerja yang tetap, lalu membuktikan jawabanmu benar.

## Tidak ada sintaks baru

Bagian ini menguji apakah kamu bisa **memilih** alat yang sudah dipelajari.

| Kalau soal mengatakan | Alat yang biasanya cocok | Teorinya |
|---|---|---|
| "ubah teks menjadi angka" | periksa pola, lalu `Number` | [variabel](../variabel/01-teori.md) |
| "kalau ... maka ..." | `if` dan `else` | [kondisi](../kondisi/01-teori.md) |
| "untuk setiap", "semua", "jumlah" | perulangan dan akumulator | [perulangan](../perulangan/01-teori.md) |
| "daftar yang memenuhi syarat" | array baru, `if`, dan `push` | [koleksi](../koleksi/01-teori.md) |
| "kembalikan dua hasil" | objek | [koleksi](../koleksi/01-teori.md) |
| rumus dipakai berulang | fungsi pembantu | [fungsi](../fungsi/01-teori.md) |

## Lima langkah mengerjakan soal

```text
1. Baca      ──► tulis masukan, aturan, keluaran
2. Contoh    ──► kerjakan satu kasus dengan tangan
3. Batas     ──► pilih kasus kosong, tepat di batas, dan tidak ada yang cocok
4. Kode      ──► tulis versi sederhana, jalankan sering-sering
5. Buktikan  ──► bandingkan hasil dengan langkah 2 dan 3
```

## Contoh: soal yang dikerjakan dengan lima langkah

> Dari daftar `{ ruang, baterai }`, hitung berapa sensor yang baterainya paling
> sedikit 20 dan paling banyak 80.

**1. Baca.** Masukannya array objek. Keluarannya satu angka. "Paling sedikit 20"
berarti 20 ikut. "Paling banyak 80" berarti 80 ikut.

**2. Contoh.** Baterai 10, 20, 50, 80, dan 90. Yang cocok 20, 50, dan 80, jadi
hasilnya 3.

**3. Batas.** Daftar kosong menghasilkan 0. Nilai 20 dan 80 harus ikut.

**4. Kode.**

```js
function hitungSedang(sensor) {
  let banyak = 0;
  for (const item of sensor) {
    if (item.baterai >= 20 && item.baterai <= 80) banyak += 1;
  }
  return banyak;
}

const data = [
  { ruang: "A", baterai: 10 },
  { ruang: "B", baterai: 20 },
  { ruang: "C", baterai: 50 },
  { ruang: "D", baterai: 80 },
  { ruang: "E", baterai: 90 },
];

console.log(hitungSedang(data));
console.log(hitungSedang([]));
```

**5. Buktikan.** Hasilnya cocok dengan langkah 2 dan 3:

```text
3
0
```

## Menerjemahkan kalimat menjadi tanda

| Kalimat | Tanda | Angka batas ikut? |
|---|---|---|
| kurang dari 20, di bawah 20 | `< 20` | tidak |
| paling banyak 20, maksimal 20 | `<= 20` | ya |
| lebih dari 20, di atas 20 | `> 20` | tidak |
| paling sedikit 20, minimal 20 | `>= 20` | ya |

Pada soal, "secara ketat lebih kecil" berarti angka batasnya **tidak** ikut.

## Kalau buntu

1. Kecilkan masalahnya. Selesaikan untuk satu data, baru untuk seluruh daftar.
2. Tampilkan nilai di setiap putaran dengan `console.log`.
3. Temukan putaran pertama yang berbeda dari hitungan tanganmu. Salahnya di situ.
4. Tulis dua dugaan, lalu uji satu per satu.

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh `hitungSedang` di atas.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `>= 20` menjadi `> 20` | Sensor mana yang tidak lagi dihitung? |
| 2. Ganti `&&` menjadi `\|\|` | Kenapa semua sensor ikut dihitung? |
| 3. Ganti baterai sensor C menjadi `null` | Apakah programnya memberi tahu ada data rusak? |

<details>
<summary>Hasil percobaan</summary>

1. Sensor B, tepat di batas. Hasilnya menjadi 2.
2. Hasilnya 5. Setiap angka pasti memenuhi salah satu syarat: minimal 20 atau maksimal 80.
3. Tidak. Hasilnya 2 dan tidak ada peringatan. Data rusak harus kamu periksa sendiri.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Soal meminta "nama ruang yang suhunya di atas 30, dan total suhunya". Alat apa saja
yang kamu butuhkan?

<details>
<summary>Jawaban</summary>

Perulangan untuk membaca data, `if` dengan `> 30`, array baru dan `push` untuk nama,
satu akumulator untuk total, lalu objek untuk mengembalikan keduanya.

</details>

## Hasil nyata: laporan sensor

Tulis `progress/workspace/pemantau-suhu/laporan.mjs` dari berkas **kosong**, tanpa
membuka kode lamamu. Sensor yang rusak mengirim `null`.

| ruang | suhu |
|---|---:|
| kamar | 31 |
| dapur | 34 |
| teras | 27 |
| gudang | `null` |

Hasil yang harus muncul:

```text
Data sah: 3 dari 4
Rata-rata: 30.7
Tertinggi: dapur (34)
Perlu dicek: kamar, dapur
Sensor bermasalah: gudang
```

Petunjuk: `(12.345).toFixed(1)` menghasilkan teks `12.3`. Data `null` tidak boleh ikut
dalam rata-rata.

**Selesai kalau:**

- hasilnya persis sama;
- program tidak gagal ketika **semua** sensor bernilai `null`, dan kamu sudah
  menentukan sendiri tulisan yang masuk akal untuk rata-ratanya;
- kamu bisa menjelaskan setiap baris tanpa bantuan.

Program ini menjadi bekal proyek berikutnya: datanya nanti datang dari API, lalu dari
sensor sungguhan.

## Sebelum mengerjakan latihan

Semua angka pada latihan adalah bilangan bulat 0 atau lebih, dan array boleh kosong.
Data buku berbentuk `{ title, stock }`. Data pesanan berbentuk `{ id, units }`, dengan
`units` berarti jumlah barang.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Kriteria lulusnya ada di
[penilaian fondasi](../../../../assessments/fondasi.md).
