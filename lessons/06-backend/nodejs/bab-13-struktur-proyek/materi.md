# Bab 13. Struktur Proyek: Routes, Service, Repository

> Prasyarat: [Bab 12](../bab-12-menguji-api/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Lihat lagi kunci bab 9 Level 3: satu rute berisi validasi, aturan bisnis, SQL, transaksi, dan pengubahan
nama kolom sekaligus. Untuk 3 rute masih bisa dibaca. Untuk 40 rute, mencari "di mana aturan batas pinjam?"
berarti membaca semuanya. Bab ini memecah kode menjadi **lapisan** dengan tugas yang jelas.

## 13.1 Tiga lapisan

```
request ─► routes ─────────► service ─────────────► repository ─────► database
           HTTP saja          aturan bisnis           SQL saja
           validasi, status   "maks 3 pinjaman"       snake_case ↔ camelCase
           ◄── response ───── ◄── objek / ErrorHttp ◄── objek biasa
```

| Lapisan | Tahu tentang | Tidak boleh tahu tentang |
|---|---|---|
| **routes** (controller) | `req`, `res`, status HTTP, validasi input | SQL |
| **service** | Aturan bisnis | `req`/`res`, SQL |
| **repository** | SQL, nama tabel dan kolom | HTTP, aturan bisnis |

Aturannya sederhana: setiap lapisan hanya memanggil lapisan **di bawahnya**.

## 13.2 Susunan folder

```
contoh/
├── server.mjs                     merangkai semua bagian, lalu listen
├── app.mjs                        buatApp({ layananBuku }): middleware, rute, penangan error
├── bersama/
│   ├── db.mjs                     pool
│   └── error.mjs                  ErrorHttp
└── buku/                          satu folder per fitur
    ├── buku.routes.mjs
    ├── buku.service.mjs
    ├── buku.service.test.mjs
    └── buku.repository.mjs
```

Folder disusun **per fitur** (`buku/`, `anggota/`, `peminjaman/`), bukan per jenis (`routes/`, `services/`).
Saat mengubah satu fitur, semua filenya berdekatan.

## 13.3 Kode setiap lapisan

Kode: `contoh/buku/buku.repository.mjs`

```js
// Lapisan REPOSITORY: satu-satunya tempat yang tahu SQL dan nama kolom database.
export function buatRepoBuku(db) {
  const keObjek = (r) => ({ id: r.id, judul: r.judul, kategori: r.kategori, stok: r.stok });

  return {
    async cariSemua({ kategori } = {}) {
      const { rows } = kategori
        ? await db.query("SELECT * FROM buku WHERE kategori = $1 ORDER BY judul", [kategori])
        : await db.query("SELECT * FROM buku ORDER BY judul");
      return rows.map(keObjek);
    },
    async cariId(id) {
      const { rows: [r] } = await db.query("SELECT * FROM buku WHERE id = $1", [id]);
      return r ? keObjek(r) : null;
    },
  };
}
```

Kode: `contoh/buku/buku.service.mjs`

```js
// Lapisan SERVICE: aturan bisnis. Tidak tahu HTTP, tidak tahu SQL.
import { ErrorHttp } from "../bersama/error.mjs";

export function buatLayananBuku({ repoBuku }) {
  return {
    daftar(kategori) {
      return repoBuku.cariSemua({ kategori });
    },
    async detail(id) {
      const buku = await repoBuku.cariId(id);
      if (!buku) throw new ErrorHttp(404, "Buku tidak ditemukan");
      return { ...buku, tersedia: buku.stok > 0 };
    },
  };
}
```

Kode: `contoh/buku/buku.routes.mjs`

```js
// Lapisan ROUTES (controller): HTTP saja. Baca request, validasi, panggil layanan, kirim response.
import express from "express";
import { z } from "zod";

const skemaQuery = z.object({ kategori: z.enum(["fiksi", "nonfiksi", "teknologi"]).optional() });
const skemaId = z.coerce.number().int().positive();

export function buatRuteBuku(layananBuku) {
  const rute = express.Router();

  rute.get("/", async (req, res) => {
    const { kategori } = skemaQuery.parse(req.query);
    res.json(await layananBuku.daftar(kategori));
  });

  rute.get("/:id", async (req, res) => {
    res.json(await layananBuku.detail(skemaId.parse(req.params.id)));
  });

  return rute;
}
```

Kode: `contoh/app.mjs`

```js
import express from "express";
import { ZodError } from "zod";
import { ErrorHttp } from "./bersama/error.mjs";
import { buatRuteBuku } from "./buku/buku.routes.mjs";

// App menerima layanan dari luar (dependency injection), jadi bisa diuji dengan layanan palsu.
export function buatApp({ layananBuku }) {
  const app = express();
  app.use(express.json());
  app.use("/buku", buatRuteBuku(layananBuku));

  app.use((req, res) => res.status(404).json({ error: "Alamat tidak dikenal" }));
  app.use((err, req, res, next) => {
    if (err instanceof ErrorHttp) return res.status(err.status).json({ error: err.message });
    if (err instanceof ZodError) return res.status(400).json({ error: "Data tidak valid" });
    console.error(err);
    res.status(500).json({ error: "Terjadi kesalahan di server" });
  });
  return app;
}
```

Kode: `contoh/server.mjs`

```js
// Satu-satunya tempat semua bagian dirangkai.
import { pool } from "./bersama/db.mjs";
import { buatRepoBuku } from "./buku/buku.repository.mjs";
import { buatLayananBuku } from "./buku/buku.service.mjs";
import { buatApp } from "./app.mjs";

const repoBuku = buatRepoBuku(pool);
const layananBuku = buatLayananBuku({ repoBuku });
const app = buatApp({ layananBuku });

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`API berjalan di http://localhost:${port}`));
```

Pola `buatXxx({ ketergantungan })` disebut **dependency injection**: setiap bagian **menerima** apa yang
dibutuhkannya dari luar, bukan meng-`import` langsung. Hanya `server.mjs` yang tahu bagian mana dipasang
dengan bagian mana.

`skemaId.parse(...)` (bukan `safeParse`) melempar `ZodError`, yang ditangkap penangan error di `app.mjs`
dan dijadikan 400. Rute jadi lebih pendek.

## 13.4 Keuntungannya: menguji tanpa database

Kode: `contoh/buku/buku.service.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { buatLayananBuku } from "./buku.service.mjs";

// Repository palsu: tanpa database, cepat, dan hasilnya kita tentukan sendiri.
const repoPalsu = {
  async cariId(id) {
    return id === 1 ? { id: 1, judul: "Sapiens", kategori: "nonfiksi", stok: 0 } : null;
  },
};
const layanan = buatLayananBuku({ repoBuku: repoPalsu });

test("detail menambahkan status tersedia", async () => {
  assert.equal((await layanan.detail(1)).tersedia, false);
});

test("detail buku yang tidak ada: 404", async () => {
  await assert.rejects(layanan.detail(2), { status: 404, message: "Buku tidak ditemukan" });
});
```

### Hasilnya

```
✔ detail menambahkan status tersedia
✔ detail buku yang tidak ada: 404
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 61.290381
```

Karena layanan menerima repository dari luar, uji bisa memberikan repository **palsu**. Uji aturan bisnis
jadi berjalan dalam milidetik, tanpa database. Dengan cara yang sama, `buatApp` bisa diuji dengan layanan
palsu (Level 3).

| Jenis uji | Menguji | Kecepatan | Jumlah di proyek |
|---|---|---|---|
| Unit | Satu lapisan, sisanya palsu | Sangat cepat | Banyak |
| Integrasi | Beberapa lapisan + database sungguhan | Sedang | Secukupnya |
| End-to-end | Seluruh aplikasi lewat browser (Kelas Expert) | Lambat | Sedikit |

## 13.5 Jangan berlebihan

Struktur ini untuk API yang akan tumbuh. Skrip 50 baris tidak perlu tiga lapisan. Kalau sebuah service
hanya meneruskan ke repository tanpa aturan apa pun (seperti `daftar` di contoh), itu wajar: lapisannya
tetap ada supaya aturan bisa ditambahkan nanti di tempat yang jelas.

## Kesalahan umum

- SQL di routes, atau `req`/`res` di service.
- Service melempar `res.status(...)` alih-alih `ErrorHttp`.
- Meng-`import` pool langsung di service, sehingga tidak bisa diuji tanpa database.
- Folder per jenis yang membuat satu fitur tersebar di lima folder.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-13-struktur-proyek/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Petakan kode lama

Tidak ada kode, jawab di `latihan/jawaban.md`.

Ambil kunci bab 9 Level 3 (`03-pinjam.mjs`). Beri warna (atau tanda di `jawaban.md`) setiap baris: routes, service, atau repository. Baris mana yang sulit ditentukan?

**Selesai kalau:**
- [ ] Setiap baris punya tempat yang jelas.

### Level 1: Repository anggota

File: [`latihan/01-repo-anggota.mjs`](latihan/01-repo-anggota.mjs), [`latihan/01-repo-anggota.test.mjs`](latihan/01-repo-anggota.test.mjs)

Export `buatRepoAnggota(db)` yang mengembalikan objek dengan method async: `semua()` → array `{ id, nama, nim, prodi }` urut id; `cariId(id)` → objek atau `null`; `jumlahPinjamanAktif(anggotaId)` → angka (bukan string!); `tambah({ nama, nim, prodi })` → objek baru. Uji memakai database sungguhan.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Layanan peminjaman dengan repository palsu

File: [`latihan/02-layanan-pinjam.mjs`](latihan/02-layanan-pinjam.mjs), [`latihan/02-layanan-pinjam.test.mjs`](latihan/02-layanan-pinjam.test.mjs)

Export `buatLayananPeminjaman({ repoAnggota, repoBuku, repoPeminjaman, hariIni })` dengan method `pinjam(anggotaId, bukuId)`. Repository yang dipakai: `repoAnggota.cariId`, `repoAnggota.jumlahPinjamanAktif`, `repoBuku.cariId` (objek dengan `stok`), `repoBuku.kurangiStok(id)`, `repoPeminjaman.tambah({ anggotaId, bukuId, tanggalPinjam, jatuhTempo })`. `hariIni()` mengembalikan tanggal `"YYYY-MM-DD"`. Aturan, diperiksa berurutan: anggota tidak ada → `ErrorHttp(404, "Anggota tidak ditemukan")`; buku tidak ada → 404 "Buku tidak ditemukan"; pinjaman aktif ≥ 3 → 409 "Batas pinjam tercapai"; stok 0 → 409 "Stok habis". Berhasil: kurangi stok, tambah catatan dengan jatuh tempo 7 hari kemudian (hati-hati akhir bulan), kembalikan hasil `repoPeminjaman.tambah`. Kalau gagal, tidak ada yang boleh diubah. Uji memakai repository palsu.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: App dengan layanan palsu

File: [`latihan/03-app.mjs`](latihan/03-app.mjs), [`latihan/03-app.test.mjs`](latihan/03-app.test.mjs)

Export `buatApp({ layananPeminjaman })`. Rute: `GET /kesehatan` → `{ "status": "ok" }`; `POST /peminjaman` body `{ anggotaId, bukuId }` (bilangan bulat positif; salah → 400 `{ "error": "Data tidak valid" }`) memanggil `layananPeminjaman.pinjam(anggotaId, bukuId)` dan menjawab 201 dengan hasilnya. Penangan error: `ErrorHttp` → status dan pesannya; body bukan JSON → 400; alamat tidak dikenal → 404 JSON; error lain → 500 `{ "error": "Terjadi kesalahan di server" }`. Uji memakai layanan palsu, tanpa database.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- routes (HTTP) → service (aturan) → repository (SQL).
- `buatXxx({ ketergantungan })` + satu tempat perangkai (`server.mjs`).
- Service diuji dengan repository palsu, app diuji dengan service palsu.

Berikutnya: [Bab 14. Proyek: API perpustakaan](../bab-14-proyek-perpustakaan/materi.md)
