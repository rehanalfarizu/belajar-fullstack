# TypeScript Dasar: JavaScript yang Diperiksa Sebelum Dijalankan

> Waktu baca: 25 menit. Dipelajari di Minggu 14, setelah JavaScript dan React dasar.
> Siapkan folder kosong, lalu `npm install --save-dev typescript` dan `npx tsc --init`.

## Kenapa ini penting

Di audit lowongan junior web developer, TypeScript muncul di sebagian besar posting React dan
Next.js. Alasannya praktis: di proyek tim, bug seperti `totl` alih-alih `total`, atau angka
yang ternyata teks, ketahuan **saat mengetik**, bukan saat pengguna sudah mengeluh.

Kabar baiknya, TypeScript **bukan bahasa baru**. TypeScript adalah JavaScript ditambah
keterangan tipe. Semua yang kamu pelajari di Fase 2 tetap berlaku.

## Cara kerjanya

```text
kode.ts  ──tsc (pemeriksa + penerjemah)──►  kode.js  ──node / browser──►  jalan
              │
              └─ salah tipe? tampilkan error, sebelum program dijalankan
```

Tipe hanya ada saat pemeriksaan. Setelah diterjemahkan ke JavaScript, semua keterangan tipe
hilang. Artinya, TypeScript **tidak** memeriksa data yang datang saat program berjalan (dari
form, API, atau file). Itu dibahas di topik berikutnya.

## Menulis tipe

```typescript
let nama: string = "Rina";
let umur = 21;                       // tipe disimpulkan otomatis: number
const harga: number[] = [15000, 12000];

umur = "dua puluh";
// error TS2322: Type 'string' is not assignable to type 'number'.
```

TypeScript pandai **menebak** tipe dari nilai awal (*inference*). Kamu tidak perlu menulis tipe
di setiap variabel. Tulis tipe di tempat yang penting: **parameter fungsi**, **bentuk data**, dan
nilai yang tidak bisa ditebak.

## Fungsi

```typescript
function hitungPajak(subtotal: number, tarif = 0.11): number {
  return subtotal * tarif;
}

hitungPajak("100000");
// error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

Ingat bug `"5" + 3 = "53"` di Fase 2? Di TypeScript, kesalahan seperti ini langsung diberi garis
merah di VS Code sebelum kamu menjalankan apa pun.

## Bentuk object: `interface` dan `type`

```typescript
interface Pesanan {
  id: number;
  pelanggan: string;
  total: number;
  catatan?: string; // ? = boleh tidak ada
}

const p: Pesanan = { id: 1, pelanggan: "Rina", total: 45000 };

const q: Pesanan = { id: 2, pelanggan: "Budi" };
// error TS2741: Property 'total' is missing in type '{ id: number; pelanggan: string; }'
// but required in type 'Pesanan'.
```

Dan salah ketik nama properti:

```typescript
const r: Pesanan = { id: 3, pelanggan: "Citra", totl: 1 };
// error TS2561: Object literal may only specify known properties,
// but 'totl' does not exist in type 'Pesanan'. Did you mean to write 'total'?
```

`interface` dan `type` hampir sama untuk mendeskripsikan object. Aturan praktis: pakai
`interface` untuk bentuk object, `type` untuk yang lain (union, alias).

### Properti opsional

`catatan?: string` berarti tipenya `string | undefined`. TypeScript memaksamu menangani
kemungkinan kosong, misalnya dengan `p.catatan?.toUpperCase()`. Bug "Cannot read properties
of undefined" jadi jauh berkurang.

## Union: salah satu dari beberapa

```typescript
type Status = "menunggu" | "dibayar" | "dikirim";
let status: Status = "dibayar";

status = "lunas";
// error TS2322: Type '"lunas"' is not assignable to type 'Status'.
```

Tipe seperti ini membuat salah ketik status mustahil. VS Code juga langsung menampilkan
pilihan yang tersedia saat kamu mengetik.

Union juga bisa berisi tipe berbeda:

```typescript
type Id = number | string;

function formatId(id: Id): string {
  if (typeof id === "number") {
    return id.toFixed(0);     // di sini TypeScript tahu id pasti number
  }
  return id.toUpperCase();    // di sini pasti string
}
```

Pengecekan `typeof` membuat TypeScript **mempersempit** tipe di setiap cabang (*narrowing*).

## Array of object

```typescript
const daftar: Pesanan[] = [p];
const total = daftar.reduce((t, x) => t + x.total, 0); // x otomatis bertipe Pesanan
```

Method array dari Fase 2 tetap dipakai. Bedanya, parameter callback langsung punya tipe, dan
VS Code bisa melengkapi nama propertinya.

## TypeScript di React

```tsx
interface KartuProdukProps {
  nama: string;
  harga: number;
  diskon?: number;
}

function KartuProduk({ nama, harga, diskon = 0 }: KartuProdukProps) {
  return <p>{nama}: Rp{harga - diskon}</p>;
}
```

File React dengan TypeScript memakai ekstensi `.tsx`. Pola yang paling sering kamu tulis:
interface untuk props, dan tipe untuk data yang diambil dari API.

## Kesalahan umum

- **Menulis tipe di setiap variabel.** Biarkan TypeScript menebak; tulis di parameter dan bentuk data.
- **`any` untuk menghilangkan error merah.** `any` mematikan pemeriksaan sepenuhnya. Kode
  `let x: any = "teks"; x.tidakAda.sama.sekali;` lolos pemeriksaan, lalu error saat dijalankan.
- **Mengira TypeScript memeriksa data dari API.** Tidak. Tipe hilang saat program berjalan.
- **Mematikan `strict`.** Mode `strict` justru yang membuat TypeScript berguna.

## Ringkasan

- TypeScript = JavaScript + tipe, diperiksa sebelum jalan, hilang setelah diterjemahkan.
- Tulis tipe di parameter fungsi dan bentuk data; sisanya ditebak otomatis.
- `interface` untuk bentuk object, `?` untuk opsional, union untuk pilihan terbatas.
- `typeof` di dalam `if` mempersempit tipe.
- Hindari `any`; nyalakan `strict`.

## Lanjut

- Topik berikutnya: [unknown, narrowing, dan generic](../02-unknown-narrowing-dan-generic/teori.md),
  bekal untuk poin 2–5 latihan TypeScript.
- Referensi lengkap: [TypeScript fundamental](../README.md).
