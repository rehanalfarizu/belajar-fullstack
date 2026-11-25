# Soal Teori: Unknown, Narrowing, dan Generic

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: `any` atau `unknown`?

Jelaskan perbedaan keduanya, lalu tentukan mana yang sebaiknya dipakai untuk hasil
`JSON.parse(teksDariServer)`. Kenapa?

## Soal 2: Error atau tidak?

```typescript
function a(x: any) {
  return x.toFixed(2);   // 1
}

function b(x: unknown) {
  return x.toFixed(2);   // 2
}

function c(x: unknown) {
  if (typeof x === "number") {
    return x.toFixed(2); // 3
  }
  return "bukan angka";
}
```

Baris mana yang ditolak pemeriksa TypeScript?

## Soal 3: Narrowing yang tepat

Pilih pengecekan yang tepat untuk memastikan:

a. `nilai` adalah teks
b. `data` adalah array
c. `hasil` bukan `null`
d. `error` adalah objek dari class `StokHabisError`
e. `obj` punya properti `email`

## Soal 4: Type guard

Lengkapi type guard ini supaya hanya mengembalikan `true` untuk object dengan `id` (number) dan
`judul` (string):

```typescript
interface Artikel {
  id: number;
  judul: string;
}

function apakahArtikel(data: unknown): data is Artikel {
  // ...
}
```

## Soal 5: `as` itu berbahaya

```typescript
const produk = JSON.parse('{"nama":"Kopi"}') as { nama: string; harga: number };
console.log(produk.harga.toFixed(0));
```

Apakah pemeriksa TypeScript memberi error? Apa yang terjadi saat dijalankan? Apa yang
seharusnya dilakukan?

## Soal 6: Generic

```typescript
function terakhir<T>(daftar: T[]): T | undefined {
  return daftar[daftar.length - 1];
}

const x = terakhir([10, 20, 30]);
const y = terakhir(["a", "b"]);
const z = terakhir([]);
```

Apa tipe dan nilai `x`, `y`? Apa nilai `z`, dan kenapa tipe kembaliannya memakai
`| undefined`?

## Soal 7: Hasil berhasil atau gagal

Pakai tipe ini:

```typescript
type Hasil<T> = { ok: true; data: T } | { ok: false; pesan: string };
```

Tulis fungsi `parseUmur(teks: string): Hasil<number>` yang gagal dengan pesan
`"bukan angka"` kalau teks tidak bisa diubah ke angka, gagal dengan `"umur tidak masuk akal"`
kalau hasilnya di bawah 0 atau di atas 150, dan berhasil kalau tidak.

## Soal 8: `never`

Jelaskan dengan kata sendiri apa gunanya baris `const tidakMungkin: never = b;` di bagian
`default` sebuah `switch`.
