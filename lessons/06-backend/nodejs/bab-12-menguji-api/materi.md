# Bab 12. Menguji API

> Prasyarat: [Bab 11](../bab-11-otorisasi/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sejak bab 1 kamu sudah menjalankan uji otomatis buatan kelas ini. Di bab ini kamu yang menulisnya. Uji
otomatis membuat kamu berani mengubah kode: kalau ada yang rusak, uji langsung memberi tahu, bukan pengguna.
Di wawancara kerja, "bagaimana kamu menguji kodemu?" adalah pertanyaan yang hampir pasti muncul.

## 12.1 `node:test` dan `assert`

Node punya *test runner* bawaan, tanpa perlu memasang Jest atau Mocha.

Kode: `contoh/stok.test.mjs` (menguji `contoh/stok.mjs`)

```js
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { kurangiStok } from "./stok.mjs";

describe("kurangiStok", () => {
  const buku = { id: 1, judul: "Sapiens", stok: 3 };

  it("mengurangi stok", () => {
    assert.deepEqual(kurangiStok(buku, 2), { id: 1, judul: "Sapiens", stok: 1 });
  });

  it("tidak mengubah objek asli", () => {
    kurangiStok(buku, 1);
    assert.equal(buku.stok, 3);
  });

  it("boleh sampai habis", () => {
    assert.equal(kurangiStok(buku, 3).stok, 0);
  });

  it("menolak jumlah lebih dari stok", () => {
    assert.throws(() => kurangiStok(buku, 4), /Stok tidak cukup/);
  });

  it("menolak jumlah tidak sah", () => {
    for (const salah of [0, -1, 1.5, "2"]) {
      assert.throws(() => kurangiStok(buku, salah), RangeError, `jumlah ${salah}`);
    }
  });
});
```

### Hasilnya

```
▶ kurangiStok
  ✔ mengurangi stok
  ✔ tidak mengubah objek asli
  ✔ boleh sampai habis
  ✔ menolak jumlah lebih dari stok
  ✔ menolak jumlah tidak sah
✔ kurangiStok
ℹ tests 5
ℹ suites 1
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 64.700697
```

| Kode | Arti |
|---|---|
| `describe(nama, fn)` | Kelompok uji |
| `it(nama, fn)` (sama dengan `test`) | Satu uji. Gagal kalau ada `assert` yang gagal atau error dilempar. |
| `assert.equal(a, b)` | `a === b` |
| `assert.deepEqual(a, b)` | Isi objek/array sama |
| `assert.throws(fn, pola)` | `fn` harus melempar error yang cocok dengan pola (regex, class, atau objek) |
| `assert.rejects(promise, pola)` | Versi async dari `throws` |
| `before`, `after`, `beforeEach` | Persiapan dan pembersihan |

Satu uji, satu perilaku. Nama uji menjelaskan perilaku itu dalam kalimat, sehingga saat gagal, namanya saja
sudah memberi tahu apa yang rusak.

## 12.2 Menguji API

Kode: `contoh/app.test.mjs`

```js
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { buatApp } from "./app.mjs";

describe("GET /buku/:id", () => {
  let server, alamat;

  before(async () => {
    server = buatApp().listen(0);                 // port 0 = pilih port kosong apa saja
    await new Promise((siap) => server.once("listening", siap));
    alamat = `http://127.0.0.1:${server.address().port}`;
  });

  after(() => server.close());

  it("200 untuk buku yang ada", async () => {
    const r = await fetch(`${alamat}/buku/1`);
    assert.equal(r.status, 200);
    assert.equal((await r.json()).judul, "Sapiens");
  });

  it("404 untuk buku yang tidak ada", async () => {
    const r = await fetch(`${alamat}/buku/9`);
    assert.equal(r.status, 404);
    assert.deepEqual(await r.json(), { error: "Buku tidak ditemukan" });
  });
});
```

### Hasilnya

```
▶ GET /buku/:id
  ✔ 200 untuk buku yang ada
  ✔ 404 untuk buku yang tidak ada
✔ GET /buku/:id
ℹ tests 2
ℹ suites 1
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 184.588462
```

Pola ini yang dibungkus oleh [`alat/uji-http.mjs`](../alat/uji-http.mjs), yang dipakai semua uji di kelas
ini: jalankan app di port acak, kirim request sungguhan dengan `fetch`, periksa status dan body.

`buatApp()` membuat app **baru** setiap dipanggil. Setiap file uji mendapat data yang bersih, tidak
terpengaruh uji lain.

## 12.3 Menguji dengan database

Uji yang menyentuh database harus mulai dari data yang sudah diketahui. Di kelas ini, `siapkanDatabase()`
dari [`alat/uji-db.mjs`](../alat/uji-db.mjs) menjalankan ulang `data/perpustakaan.sql` sebelum setiap file
uji. `npm run uji` juga menjalankan file uji satu per satu (`--test-concurrency=1`), supaya dua file tidak
mengubah database yang sama secara bersamaan.

Di proyek sungguhan, uji memakai **database terpisah** (misalnya `perpus_uji`), bukan database tempat kamu
mencoba-coba.

## 12.4 Uji yang baik menangkap kesalahan

Uji yang selalu lulus tidak berguna. Cara mengukur kualitas uji: buat versi kode yang **sengaja salah**
(disebut *mutan*), lalu lihat apakah ujimu gagal. Kalau ujimu tetap lulus pada kode yang salah, ada perilaku
yang belum diuji.

Semua latihan bab ini memakai cara itu. Di folder `latihan/versi/` ada satu versi benar (`-asli`) dan
beberapa versi salah (`-a`, `-b`, ...). Kamu menulis uji di file `*.uji.mjs`, lalu `npm run uji` memeriksa
bahwa ujimu lulus di versi asli dan gagal di setiap versi salah. Jangan langsung membaca versi salahnya:
tulis uji dari spesifikasi dulu, baru lihat versi mana yang lolos.

Untuk mencoba ujimu langsung di satu versi:

```bash
VERSI=asli node --test bab-12-menguji-api/latihan/01-denda.uji.mjs
VERSI=c node --test bab-12-menguji-api/latihan/01-denda.uji.mjs
```

## 12.5 Cakupan (coverage)

```
# start of coverage report
# --------------------------------------------------------------
# file          | line % | branch % | funcs % | uncovered lines
# --------------------------------------------------------------
# stok.mjs      | 100.00 |   100.00 |  100.00 | 
# stok.test.mjs | 100.00 |   100.00 |  100.00 | 
# --------------------------------------------------------------
# all files     | 100.00 |   100.00 |  100.00 | 
# --------------------------------------------------------------
# end of coverage report
```

Laporan ini menunjukkan baris mana yang tidak pernah dijalankan uji. Cakupan 100% **tidak** berarti kode
bebas bug (baris yang dijalankan belum tentu diperiksa hasilnya), tapi baris yang tidak tercakup pasti
belum diuji.

## Kesalahan umum

- Uji yang hanya memeriksa "tidak error", tanpa memeriksa hasil.
- Hanya menguji jalan yang lancar. Bug paling sering ada di batas (0, maksimal, kosong) dan di jalur gagal.
- Uji yang bergantung pada urutan atau pada uji lain.
- Uji yang bergantung pada tanggal hari ini atau angka acak tanpa dikendalikan.
- Menguji detail dalam (nama variabel, fungsi privat), bukan perilaku yang terlihat dari luar.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-12-menguji-api/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Rusak dengan sengaja

Tidak ada kode, jawab di `latihan/jawaban.md`.

Di `contoh/stok.mjs`, ubah `buku.stok < jumlah` menjadi `buku.stok <= jumlah`. Jalankan `contoh/stok.test.mjs`. Uji mana yang gagal, dan kenapa? Kembalikan, lalu hapus `...buku,` dan ulangi. Tulis di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa menunjuk uji mana yang menangkap setiap perubahan.

### Level 1: Uji fungsi denda

File: [`latihan/01-denda.uji.mjs`](latihan/01-denda.uji.mjs), [`latihan/01-denda.uji.test.mjs`](latihan/01-denda.uji.test.mjs), [`latihan/denda.mjs`](latihan/denda.mjs), [`latihan/versi/denda-asli.mjs`](latihan/versi/denda-asli.mjs), [`latihan/versi/denda-a.mjs`](latihan/versi/denda-a.mjs), [`latihan/versi/denda-b.mjs`](latihan/versi/denda-b.mjs), [`latihan/versi/denda-c.mjs`](latihan/versi/denda-c.mjs), [`latihan/versi/denda-d.mjs`](latihan/versi/denda-d.mjs), [`latihan/versi/denda-e.mjs`](latihan/versi/denda-e.mjs), [`latihan/versi/denda-f.mjs`](latihan/versi/denda-f.mjs), [`latihan/versi/denda-g.mjs`](latihan/versi/denda-g.mjs)

Tulis uji untuk `hitungDenda(hari, jenis)` (import dari `./denda.mjs`). Spesifikasinya: tarif mahasiswa Rp1.000/hari (bawaan), dosen Rp500/hari; denda paling banyak Rp20.000 untuk semua jenis; `hari` 0 atau negatif → 0; `hari` bukan bilangan bulat → melempar error; `jenis` selain dua itu → melempar error. Ujimu harus lulus di versi asli dan gagal di 7 versi salah.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Uji API katalog

File: [`latihan/02-katalog.uji.mjs`](latihan/02-katalog.uji.mjs), [`latihan/02-katalog.uji.test.mjs`](latihan/02-katalog.uji.test.mjs), [`latihan/katalog.mjs`](latihan/katalog.mjs), [`latihan/versi/katalog-asli.mjs`](latihan/versi/katalog-asli.mjs), [`latihan/versi/katalog-a.mjs`](latihan/versi/katalog-a.mjs), [`latihan/versi/katalog-b.mjs`](latihan/versi/katalog-b.mjs), [`latihan/versi/katalog-c.mjs`](latihan/versi/katalog-c.mjs), [`latihan/versi/katalog-d.mjs`](latihan/versi/katalog-d.mjs), [`latihan/versi/katalog-e.mjs`](latihan/versi/katalog-e.mjs), [`latihan/versi/katalog-f.mjs`](latihan/versi/katalog-f.mjs)

Tulis uji HTTP untuk `buatApp()` dari `./katalog.mjs` (pakai `jalankan` dari `../../alat/uji-http.mjs`; buat app baru di setiap uji yang mengubah data). Data awal: buku 1 Laskar Pelangi (fiksi), 2 Sapiens (nonfiksi), 3 Clean Code (teknologi). Spesifikasi: `GET /buku` → 200 semua; `?kategori=` menyaring, kategori tidak dikenal → 400; `GET /buku/:id` → 200 atau 404 `{ error }`; `POST /buku` `{ judul, kategori }` → 201 dengan `id` baru (id dari body diabaikan); judul kosong atau kategori salah → 400. Harus menangkap 6 versi salah.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Uji keamanan login

File: [`latihan/03-login.uji.mjs`](latihan/03-login.uji.mjs), [`latihan/03-login.uji.test.mjs`](latihan/03-login.uji.test.mjs), [`latihan/login.mjs`](latihan/login.mjs), [`latihan/versi/login-asli.mjs`](latihan/versi/login-asli.mjs), [`latihan/versi/login-a.mjs`](latihan/versi/login-a.mjs), [`latihan/versi/login-b.mjs`](latihan/versi/login-b.mjs), [`latihan/versi/login-c.mjs`](latihan/versi/login-c.mjs), [`latihan/versi/login-d.mjs`](latihan/versi/login-d.mjs), [`latihan/versi/login-e.mjs`](latihan/versi/login-e.mjs), [`latihan/versi/login-f.mjs`](latihan/versi/login-f.mjs), [`latihan/versi/login-g.mjs`](latihan/versi/login-g.mjs)

Tulis uji untuk `buatApp()` dari `./login.mjs`. Satu akun: `sari@perpus.test` / `sari12345`, nama `Sari Wulandari`. Spesifikasi `POST /login` `{ email, password }`: benar → 200 `{ nama }` (tidak ada field lain) dan cookie `token` yang `HttpOnly`; salah, kosong, atau email tidak dikenal → **semuanya** 401 dengan pesan yang sama; setelah 5 kali gagal berturut-turut untuk satu email, percobaan berikutnya (walau benar) → 429; login yang berhasil mengatur ulang hitungan gagal. Harus menangkap 7 versi salah. Setiap versi salah adalah celah keamanan sungguhan: di `jawaban.md`, tulis kerugian yang bisa ditimbulkan setiap celah.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `describe`/`it` + `assert` dari `node:test`, tanpa paket tambahan.
- API diuji lewat HTTP sungguhan di port acak, dengan app baru dan data yang diketahui.
- Kualitas uji diukur dari kemampuannya menangkap kode yang salah.

Berikutnya: [Bab 13. Struktur proyek](../bab-13-struktur-proyek/materi.md)
