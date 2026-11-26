# Computational Thinking: Berpikir Dulu, Baru Mengetik

> Waktu baca: 20 menit. Setelah ini kerjakan [soal teori](soal-teori.md) di kertas,
> lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

## Kenapa ini penting

Coba ingat saat kamu membuka file kosong di VS Code lalu bingung harus mengetik apa.
Biasanya masalahnya bukan lupa sintaks. Kamu belum tahu **langkah-langkahnya**.

Komputer tidak bisa menebak maksudmu. Ia hanya menjalankan perintah yang urut dan
pasti. *Computational thinking* (berpikir komputasional) adalah kebiasaan mengubah
masalah yang masih kabur menjadi langkah-langkah sejelas itu, **sebelum** menulis kode.

Kalau langkahnya sudah jelas, menulis kode tinggal menerjemahkan. Kalau langkahnya
belum jelas, kode apa pun yang kamu tulis hanya tebakan, dan di sinilah orang
biasanya lari ke AI.

## Analogi: memberi arah jalan lewat WhatsApp

Temanmu baru pertama kali ke Jogja dan minta arah dari Stasiun Tugu ke kampus. Kamu
tidak menulis "ya ke Amikom aja". Kamu menulis:

1. Keluar stasiun lewat pintu timur.
2. Belok kiri ke Jalan Mangkubumi, lurus sampai Tugu.
3. Di Tugu ambil kanan ke Jalan Jenderal Sudirman.
4. ...

Tanpa sadar kamu sudah melakukan empat hal: memecah perjalanan jadi potongan kecil,
memakai pola yang berulang ("lurus sampai X, lalu belok"), membuang detail yang tidak
penting (warna gedung, nama warung), dan menyusun urutan yang pasti. Itulah empat pilar
computational thinking.

## Empat pilar, satu contoh

Kita pakai satu masalah dari awal sampai akhir:

> Dosen punya data kehadiran mahasiswa. Mahasiswa boleh ikut UAS kalau kehadirannya
> minimal 75% dari 14 pertemuan. Buat daftar nama mahasiswa yang boleh ikut UAS.

### 1. Dekomposisi: pecah masalah jadi bagian kecil

Masalah "buat daftar peserta UAS" terlalu besar untuk langsung dikodekan. Pecah:

- Hitung persentase kehadiran **satu** mahasiswa.
- Tentukan apakah **satu** mahasiswa boleh ikut UAS.
- Ulangi untuk **semua** mahasiswa, kumpulkan yang boleh.
- Tampilkan hasilnya.

Perhatikan kata "satu". Hampir selalu lebih mudah memikirkan satu data dulu, baru
mengulanginya untuk banyak data.

### 2. Pengenalan pola: cari yang mirip

Langkah "ulangi untuk semua, kumpulkan yang memenuhi syarat" adalah pola yang akan
kamu temui terus:

- Cari produk yang stoknya habis.
- Cari pesanan yang belum dibayar.
- Cari mahasiswa yang nilainya di bawah 60.

Bentuknya sama: **daftar → cek satu per satu → simpan yang cocok**. Begitu kamu
mengenali pola ini, kamu tidak mulai dari nol lagi. Di JavaScript, pola ini nanti
punya nama sendiri, `filter`.

### 3. Abstraksi: buang detail yang tidak penting

Data mahasiswa di kampus berisi NIM, alamat, nomor HP, IPK, foto, dan lain-lain. Untuk
masalah ini kita hanya butuh **nama** dan **jumlah hadir**. Sisanya kita abaikan.

Abstraksi juga berarti memberi nama pada sebuah ide. Daripada setiap kali menulis
"jumlah hadir dibagi 14 dikali 100", kita sebut saja `persenHadir`. Setelah diberi
nama, kita bisa memakainya tanpa memikirkan isinya lagi.

### 4. Algoritma: susun langkah yang urut dan pasti

Tulis langkahnya dalam bahasa Indonesia biasa. Ini disebut **pseudocode**.

```text
TOTAL_PERTEMUAN = 14
BATAS = 75

untuk menghitung persenHadir(hadir):
    kembalikan hadir / TOTAL_PERTEMUAN × 100

untuk mengecek bolehUjian(mahasiswa):
    kembalikan persenHadir(hadir milik mahasiswa) >= BATAS

peserta = daftar kosong
untuk setiap mahasiswa di data:
    kalau bolehUjian(mahasiswa):
        tambahkan nama mahasiswa ke peserta
tampilkan peserta
```

Pseudocode tidak punya aturan baku. Syaratnya cuma satu: orang lain bisa mengikutinya
tanpa bertanya. Kalau kamu sendiri belum bisa menulis pseudocode-nya, berarti
masalahnya belum kamu pahami. Menulis kode saat itu hanya akan membuatmu buntu.

## Dari pseudocode ke kode

Sekarang terjemahkan baris demi baris. Perhatikan bentuknya hampir sama.

```javascript
const kehadiran = [
  { nama: "Andi", hadir: 12 },
  { nama: "Budi", hadir: 10 },
  { nama: "Citra", hadir: 14 },
];

const TOTAL_PERTEMUAN = 14;
const BATAS_PERSEN = 75;

function persenHadir(hadir) {
  return (hadir / TOTAL_PERTEMUAN) * 100;
}

function bolehUjian(mahasiswa) {
  return persenHadir(mahasiswa.hadir) >= BATAS_PERSEN;
}

const peserta = [];
for (const mhs of kehadiran) {
  if (bolehUjian(mhs)) {
    peserta.push(mhs.nama);
  }
}

console.log(peserta); // [ 'Andi', 'Citra' ]
```

Budi hadir 10 kali, jadi 10 / 14 × 100 ≈ 71,4%, di bawah 75%. Andi 12 kali, sekitar
85,7%. Citra 14 kali, 100%. Hasilnya `[ 'Andi', 'Citra' ]`.

## Langkah kelima yang sering dilupakan: kasus tepi

Kasus tepi adalah input yang "aneh" tapi mungkin terjadi. Pikirkan **sebelum** menulis
kode, bukan setelah aplikasinya rusak.

| Kasus | Pertanyaan yang harus dijawab |
|---|---|
| Daftar mahasiswa kosong | Hasilnya daftar kosong, bukan error |
| `hadir` = 14,5 atau 20 | Lebih dari total pertemuan. Ditolak atau dianggap salah input? |
| `hadir` negatif | Jelas salah input. Mau ditolak? |
| Tepat 75% | Soal bilang "minimal", jadi `>=`, bukan `>` |

Kasus terakhir penting. Banyak bug lahir dari satu karakter: `>` dan `>=`. Baca soal
pelan-pelan dan cari kata seperti "minimal", "lebih dari", "paling banyak".

## Cara memakai computational thinking saat membaca soal

Setiap kali membuka soal baru, jawab empat pertanyaan ini di kertas sebelum menyentuh
keyboard:

1. **Input**-nya apa? (data apa yang diberikan, bentuknya bagaimana)
2. **Output**-nya apa? (hasil yang diminta, bentuknya bagaimana)
3. **Aturan**-nya apa? (rumus, syarat, urutan)
4. **Kasus tepi**-nya apa? (kosong, nol, negatif, tepat di batas)

Lalu tulis pseudocode. Baru kemudian buka editor.

## Kesalahan umum

- **Langsung mengetik kode.** Rasanya lebih cepat, padahal ujungnya buntu lebih lama.
- **Memikirkan semua data sekaligus.** Selesaikan untuk satu data dulu.
- **Pseudocode terlalu umum.** "Proses datanya" bukan langkah. "Untuk setiap
  mahasiswa, hitung persen hadir" baru langkah.
- **Urutan pengecekan salah.** Kalau ada beberapa syarat yang saling tumpang tindih,
  cek yang paling khusus dulu. Contoh klasiknya ada di soal FizzBuzz.
- **Mengabaikan kata kunci batas.** "Minimal 75" ≠ "lebih dari 75".

## Ringkasan

- Computational thinking = mengubah masalah kabur jadi langkah pasti, sebelum ngoding.
- Dekomposisi: pecah besar jadi kecil. Mulai dari satu data.
- Pola: kenali bentuk yang berulang ("daftar → cek → simpan yang cocok").
- Abstraksi: ambil yang penting saja, beri nama pada ide.
- Algoritma: tulis pseudocode yang bisa diikuti orang lain, lalu pikirkan kasus tepi.

## Lanjut

- Pendalaman: [Cara berpikir saat memecahkan masalah](../../../../modul-logika-problem-solving/00-cara-berpikir.md)
  (langkah Pólya, tabel telusur, metode dua dugaan).
- Praktik pertama: [soal logika 01, nilai huruf](../../../../modul-logika-problem-solving/soal/01-nilai-huruf.md)
  dan [FizzBuzz](../../../../level-1-dasar-web/kelas-javascript/bab-17-proyek-latihan/soal/03-fizzbuzz.md).
- Topik berikutnya: [Membaca kode](../02-membaca-kode/teori.md).
