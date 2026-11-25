# Unknown, Narrowing, dan Generic: Tipe untuk Data dari Luar

> Waktu baca: 25 menit. Prasyarat: [TypeScript dasar](../01-tipe-dasar/teori.md).

## Kenapa ini penting

Di topik sebelumnya, ada batasan penting: tipe hilang saat program berjalan. Data yang datang
dari luar (respons API, isi form, `JSON.parse`, `localStorage`) bisa berbentuk apa saja,
walaupun interface-mu bilang lain.

Topik ini membahas cara jujur menangani data seperti itu: anggap **tidak diketahui** dulu,
periksa, baru percaya. Ditambah *generic*, yaitu cara menulis fungsi dan tipe yang bisa
dipakai untuk banyak jenis data. Keduanya adalah inti latihan TypeScript di repo ini.

## `any` vs `unknown`

| | `any` | `unknown` |
|---|---|---|
| Arti | "Terserah, jangan periksa" | "Belum tahu, periksa dulu" |
| Boleh dipakai langsung? | Ya, apa pun | **Tidak**, harus dipersempit dulu |
| Aman? | Tidak | Ya |

```typescript
function panjangTeks(x: unknown): number {
  return x.length;
  // error TS18046: 'x' is of type 'unknown'.
}
```

TypeScript menolak karena `x` bisa saja angka. Kamu harus membuktikan dulu:

```typescript
function panjangTeks(x: unknown): number {
  if (typeof x === "string") {
    return x.length; // di sini x pasti string
  }
  return 0;
}
```

Aturan praktis: **data dari luar diberi tipe `unknown`**, bukan `any` dan bukan langsung
interface.

## Narrowing: mempersempit tipe

*Narrowing* adalah pengecekan yang membuat TypeScript yakin tipe sebuah nilai lebih spesifik.

| Pengecekan | Cocok untuk |
|---|---|
| `typeof x === "string"` | Tipe dasar: string, number, boolean |
| `x !== null` | Membuang kemungkinan `null` |
| `"nama" in x` | Memastikan object punya properti tertentu |
| `Array.isArray(x)` | Memastikan array |
| `x instanceof Error` | Memastikan objek dari class tertentu |

### Type guard: membungkus pengecekan menjadi fungsi

```typescript
interface Produk {
  nama: string;
  harga: number;
}

function apakahProduk(data: unknown): data is Produk {
  if (typeof data !== "object" || data === null) return false;
  const d = data as Record<string, unknown>;
  return typeof d.nama === "string" && typeof d.harga === "number";
}

const dariApi: unknown = JSON.parse('{"nama":"Kopi","harga":"15000"}');

if (apakahProduk(dariApi)) {
  console.log(dariApi.harga.toFixed(0)); // aman: pasti Produk
} else {
  console.log("bentuk data tidak valid"); // ← ini yang terjadi: harga berupa teks
}
```

`data is Produk` di tipe kembalian adalah janji ke TypeScript: "kalau fungsi ini mengembalikan
`true`, anggap `data` bertipe `Produk`". Pengecekannya kamu tulis sendiri, jadi **harus benar**.

Contoh di atas menangkap bug nyata: API mengirim harga sebagai teks `"15000"`. Tanpa pengecekan,
bug ini lolos sampai ada perhitungan yang menghasilkan `"1500012000"`.

Di proyek nyata, pengecekan seperti ini sering ditulis dengan library validasi (misalnya Zod),
tapi idenya sama.

## Generic: tipe sebagai parameter

Bayangkan fungsi yang mengambil isi pertama sebuah array. Isinya bisa angka, teks, atau Produk.

```typescript
function pertama<T>(daftar: T[]): T | undefined {
  return daftar[0];
}

const a = pertama([1, 2, 3]);   // a bertipe number | undefined
const b = pertama(["x", "y"]);  // b bertipe string | undefined
```

`<T>` adalah "parameter tipe". Seperti parameter fungsi menerima **nilai**, parameter tipe
menerima **tipe**, dan TypeScript mengisinya otomatis dari argumen. Huruf `T` hanyalah
kebiasaan (dari *Type*); nama lain boleh.

Kamu sudah memakai generic tanpa sadar: `Array<number>` sama dengan `number[]`, dan
`useState<Produk[]>([])` di React adalah generic.

## Discriminated union: hasil berhasil atau gagal

Pola yang sangat berguna untuk fungsi yang bisa gagal:

```typescript
type Hasil<T> =
  | { ok: true; data: T }
  | { ok: false; pesan: string };

function bagi(x: number, y: number): Hasil<number> {
  if (y === 0) return { ok: false, pesan: "pembagi nol" };
  return { ok: true, data: x / y };
}

const h = bagi(10, 0);
if (h.ok) {
  console.log(h.data);  // hanya boleh diakses kalau ok true
} else {
  console.log(h.pesan); // "pembagi nol"
}
```

Properti `ok` membedakan dua bentuk (*discriminant*). Setelah `if (h.ok)`, TypeScript tahu
bentuk mana yang sedang dipakai. Kamu **tidak bisa** lupa mengecek kegagalan, karena `h.data`
tidak bisa diakses sebelum dicek.

## Memastikan semua kasus ditangani

```typescript
type Bentuk =
  | { jenis: "lingkaran"; r: number }
  | { jenis: "persegi"; sisi: number };

function luas(b: Bentuk): number {
  switch (b.jenis) {
    case "lingkaran":
      return Math.PI * b.r ** 2;
    case "persegi":
      return b.sisi ** 2;
    default: {
      const tidakMungkin: never = b;
      return tidakMungkin;
    }
  }
}
```

`never` adalah tipe untuk "tidak mungkin terjadi". Kalau besok seseorang menambah
`{ jenis: "segitiga"; ... }` ke `Bentuk` tapi lupa menambah `case`, baris `never` langsung
error, karena `b` sekarang bisa berupa segitiga. Lupa menangani kasus baru ketahuan saat itu
juga, bukan di production.

## Kesalahan umum

- **`as Produk` untuk data dari luar.** `as` hanya "memaksa" TypeScript percaya, tanpa
  memeriksa apa pun. Kalau datanya salah, bug tetap terjadi.
- **Type guard yang mengecek terlalu sedikit**, misalnya hanya `"nama" in data`.
- **`any` di parameter generic**, sehingga manfaatnya hilang.
- **Mengakses `h.data` tanpa mengecek `h.ok`** (TypeScript akan menolak, dan itu bagus).

## Ringkasan

- Data dari luar: `unknown`, lalu periksa. Hindari `any` dan `as`.
- Narrowing: `typeof`, `!== null`, `in`, `Array.isArray`, `instanceof`.
- Type guard `data is T` membungkus pengecekan; isinya harus benar.
- Generic `<T>` = tipe sebagai parameter.
- Discriminated union untuk hasil berhasil/gagal; `never` untuk memastikan semua kasus ditangani.

## Lanjut

- Praktikum: [latihan TypeScript (product catalog)](../../../materi-praktikum/04-latihan-typescript/README.md).
  Rencana belajar meminta poin 1–5 dulu; poin 6 memakai `never` dari topik ini.
- Referensi lengkap: [TypeScript fundamental](../README.md).
