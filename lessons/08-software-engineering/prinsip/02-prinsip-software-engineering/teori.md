# Prinsip Software Engineering: Kode yang Bisa Diubah Tanpa Takut

> Waktu baca: 20 menit. Prasyarat: [cara berpikir programmer](../../../01-computational-thinking/konsep/README.md)
> dan [cara kerja komputer dan web](../../../00-computing-fundamentals/komputer-dan-web/teori.md). Contoh test dijalankan
> dengan `node --test` di Node 22.

## Kenapa ini penting

Membuat kode yang **jalan** hanya separuh pekerjaan. Separuh lainnya adalah membuat kode yang bisa
**diubah**: besok ada aturan denda baru, minggu depan ada fitur baru, bulan depan temanmu yang
membacanya. Di tempat kerja, sebagian besar waktu developer dipakai membaca dan mengubah kode yang
sudah ada, bukan menulis dari nol.

Prinsip di topik ini bukan aturan hafalan. Masing-masing menjawab satu pertanyaan: "bagaimana supaya
perubahan berikutnya tidak menakutkan?"

## Analogi: lemari dengan laci berlabel

Lemari tanpa laci, dengan semua barang ditumpuk, masih bisa dipakai. Tapi untuk mengambil kaus kaki,
kamu harus membongkar semuanya, dan barang lain ikut berantakan. Lemari dengan laci berlabel
membuatmu bisa mengubah isi satu laci tanpa menyentuh laci lain.

## 1. Mulai dari masalah, bukan dari teknologi

Sebelum memilih framework atau menulis kode, tulis dulu:

- Siapa penggunanya, dan masalah apa yang diselesaikan?
- Apa yang masuk (input) dan apa yang keluar (output)?
- Apa aturan bisnisnya? ("Denda Rp1.000 per hari, maksimal Rp50.000.")
- Kasus tepi apa yang mungkin? (Dikembalikan lebih awal, tanggal kosong, terlambat setahun.)

Pertanyaan "pakai React atau Vue?" datang setelah semua itu jelas.

## 2. Satu bagian, satu tanggung jawab

Bandingkan dua versi fungsi pengembalian buku:

```js
// Versi campur aduk: membaca request, menghitung, menyimpan, dan menjawab di satu tempat
app.post("/kembali/:id", async (req, res) => {
  const p = await db.query("SELECT * FROM pinjaman WHERE id = $1", [req.params.id]);
  const hari = Math.floor((new Date() - p.rows[0].jatuh_tempo) / 86400000);
  let denda = hari > 0 ? hari * 1000 : 0;
  if (denda > 50000) denda = 50000;
  await db.query("UPDATE pinjaman SET denda = $1, kembali = now() WHERE id = $2", [denda, req.params.id]);
  res.json({ denda });
});
```

```js
// denda.js: hanya aturan bisnis, tanpa database, tanpa HTTP
const DENDA_PER_HARI = 1000;
const DENDA_MAKSIMAL = 50000;
const MS_PER_HARI = 24 * 60 * 60 * 1000;

function hariTerlambat(jatuhTempo, tanggalKembali) {
  const selisih = Math.floor((tanggalKembali - jatuhTempo) / MS_PER_HARI);
  return Math.max(0, selisih);
}

function hitungDenda(hari) {
  return Math.min(hari * DENDA_PER_HARI, DENDA_MAKSIMAL);
}
```

Route cukup memanggil fungsi itu. Keuntungannya:

- Aturan denda bisa **diuji tanpa server dan database**.
- Kalau aturan berubah, hanya satu file yang diubah.
- Angka ajaib (`86400000`, `50000`) menjadi konstanta bernama, sehingga artinya jelas.

Pemisahan yang umum di aplikasi web:

| Lapisan | Tugas | Contoh |
|---|---|---|
| Route / controller | Membaca request, memanggil logika, mengembalikan response | Express handler, Laravel controller |
| Logika (service) | Aturan bisnis, tanpa tahu soal HTTP | `hitungDenda` |
| Data | Membaca dan menyimpan | Query SQL, model Eloquent |

## 3. Test: jaring pengaman untuk perubahan

```js
// denda.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { hariTerlambat, hitungDenda } = require("./denda");

test("tidak terlambat berarti 0 hari", () => {
  assert.equal(hariTerlambat(new Date("2026-11-10"), new Date("2026-11-08")), 0);
});

test("terlambat 3 hari", () => {
  assert.equal(hariTerlambat(new Date("2026-11-10"), new Date("2026-11-13")), 3);
});

test("denda dibatasi maksimal", () => {
  assert.equal(hitungDenda(3), 3000);
  assert.equal(hitungDenda(100), 50000);
});
```

`node --test` menjalankan ketiganya: `pass 3, fail 0`. Sekarang, kalau seseorang mengubah aturan
denda dan tanpa sengaja merusak batas maksimal, test langsung gagal sebelum kodenya sampai ke
pengguna. Fungsi yang tidak bergantung pada database atau waktu sekarang (*fungsi murni*) adalah
yang paling mudah diuji, dan itu alasan lain untuk memisahkan logika dari lapisan lain.

## 4. Tiga prinsip sederhana

- **KISS** (*Keep It Simple*): pilih solusi paling sederhana yang benar. Kode pintar yang sulit
  dibaca adalah utang.
- **YAGNI** (*You Aren't Gonna Need It*): jangan membuat fitur atau pengaturan "untuk jaga-jaga".
  Buat saat benar-benar dibutuhkan.
- **DRY** (*Don't Repeat Yourself*): aturan yang sama sebaiknya ditulis di satu tempat. Tapi hati-
  hati: dua kode yang **kebetulan mirip** belum tentu aturan yang sama. Menggabungkannya terlalu cepat
  bisa membuat satu fungsi penuh `if` untuk melayani dua kebutuhan yang berbeda. Tunggu sampai pola
  muncul tiga kali, atau sampai kamu yakin artinya memang sama.

## 5. Nama yang jujur

```js
// sulit dibaca
function proc(d, x) { return d.filter((i) => i.s === x); }

// jelas
function pinjamanDenganStatus(daftarPinjaman, status) {
  return daftarPinjaman.filter((p) => p.status === status);
}
```

Nama fungsi menjelaskan apa yang dilakukan, nama variabel menjelaskan isinya. Kalau sulit memberi
nama, biasanya fungsinya mengerjakan terlalu banyak hal.

## 6. Perubahan kecil dan aman

- **Commit kecil** dengan pesan yang jelas, satu tujuan per commit.
- **Branch dan pull request**: perubahan dibaca orang lain sebelum digabung
  ([topik Git](../../../00-computing-fundamentals/git/materi-teori/00-mulai-di-sini.md)).
- Jalankan test sebelum push.
- **Pikirkan operasionalnya**: bagaimana tahu fitur ini rusak di production? Apa log-nya? Bagaimana
  membatalkannya kalau bermasalah?

## Kesalahan umum

- Langsung menulis kode sebelum aturan dan kasus tepi jelas.
- Satu fungsi atau handler mengerjakan semuanya.
- Angka ajaib tanpa nama.
- Tidak ada test, sehingga setiap perubahan terasa menakutkan.
- Menggabungkan kode yang kebetulan mirip menjadi satu fungsi rumit.
- Commit raksasa "update" berisi puluhan perubahan tak berhubungan.

## Ringkasan

- Pahami masalah, input, output, aturan, dan kasus tepi sebelum menulis kode.
- Pisahkan tanggung jawab: route, logika, data. Logika murni mudah diuji.
- Test adalah jaring pengaman yang membuat perubahan tidak menakutkan.
- KISS, YAGNI, dan DRY dengan hati-hati.
- Nama yang jujur, commit kecil, review, dan pikirkan cara memantau di production.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [02-latihan-kode-rapi](../../../../labs/fundamentals/rekayasa/02-latihan-kode-rapi/TUGAS.md).
- Referensi ringkas: [03-software-engineering-principles.md](../../../../docs/software-engineering/prinsip-rekayasa.md)
  dan [kode rapi dan struktur folder](../../../../docs/software-engineering/fondasi/06-kode-rapi-dan-struktur-folder.md).
- Topik berikutnya: [pola pikir keamanan dan performa](../03-pola-pikir-keamanan-dan-performa/teori.md).
