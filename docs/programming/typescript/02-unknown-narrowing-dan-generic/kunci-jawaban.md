# Kunci Jawaban: Unknown, Narrowing, dan Generic

Pesan error dan perilaku di sini sudah dicek dengan TypeScript 5.9 (`tsc --strict`) dan Node.js 22.

---

## Soal 1

- `any`: pemeriksaan dimatikan. Apa pun boleh dilakukan, dan kesalahan baru ketahuan saat
  program berjalan.
- `unknown`: tipenya belum diketahui. TypeScript **menolak** pemakaian apa pun sampai kamu
  membuktikan tipenya dengan pengecekan.

Untuk hasil `JSON.parse` dari server, pakai **`unknown`**. Isinya dikirim pihak lain dan bisa
berbentuk apa saja. `unknown` memaksamu memeriksa dulu, sehingga data yang salah bentuk
tertangkap di satu tempat, bukan menyebar sebagai bug di seluruh aplikasi.

## Soal 2

Hanya baris **2** yang ditolak: `'x' is of type 'unknown'`.

Baris 1 lolos karena `any` (tapi bisa error saat jalan). Baris 3 lolos karena `typeof` sudah
mempersempit `x` menjadi `number`.

## Soal 3

a. `typeof nilai === "string"`
b. `Array.isArray(data)`
c. `hasil !== null`
d. `error instanceof StokHabisError`
e. `"email" in obj` (setelah memastikan `obj` adalah object dan bukan `null`)

## Soal 4

```typescript
function apakahArtikel(data: unknown): data is Artikel {
  if (typeof data !== "object" || data === null) return false;
  const d = data as Record<string, unknown>;
  return typeof d.id === "number" && typeof d.judul === "string";
}
```

Baris `as Record<string, unknown>` tidak memaksa bentuk apa pun, hanya mengizinkan kita
membaca properti yang tipenya tetap `unknown`, lalu masing-masing diperiksa.

## Soal 5

**Tidak ada error** dari pemeriksa: `as` membuat TypeScript percaya begitu saja.

Saat dijalankan, `produk.harga` adalah `undefined`, dan `.toFixed(0)` menghasilkan
`TypeError: Cannot read properties of undefined (reading 'toFixed')`.

Yang seharusnya: beri tipe `unknown` pada hasil `JSON.parse`, lalu periksa dengan type guard
sebelum memakainya. Kalau tidak lolos, tangani sebagai data tidak valid.

## Soal 6

- `x`: tipe `number | undefined`, nilai **30**.
- `y`: tipe `string | undefined`, nilai **"b"**.
- `z`: nilai **`undefined`**. Array kosong tidak punya isi terakhir; `daftar[-1]` menghasilkan
  `undefined`.

`| undefined` membuat TypeScript memaksa pemanggil menangani kemungkinan array kosong, bukan
berpura-pura hasilnya selalu ada.

## Soal 7

```typescript
function parseUmur(teks: string): Hasil<number> {
  const umur = Number(teks);
  if (teks.trim() === "" || Number.isNaN(umur)) {
    return { ok: false, pesan: "bukan angka" };
  }
  if (umur < 0 || umur > 150) {
    return { ok: false, pesan: "umur tidak masuk akal" };
  }
  return { ok: true, data: umur };
}
```

Pengecekan `teks.trim() === ""` penting karena `Number("")` menghasilkan 0, bukan `NaN`
(ingat topik variabel dan tipe data).

## Soal 8

Contoh jawaban:

> Kalau semua kemungkinan sudah ditangani oleh `case`, nilai yang sampai ke `default` tidak
> mungkin ada, jadi tipenya `never`. Kalau suatu hari ada jenis baru yang ditambahkan ke union
> tapi lupa diberi `case`, nilai itu bisa sampai ke `default`, dan TypeScript langsung memberi
> error di baris tersebut. Jadi baris ini adalah alarm otomatis: lupa menangani kasus baru
> ketahuan saat kode ditulis, bukan saat aplikasi dipakai.
