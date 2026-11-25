# Kunci Jawaban: TypeScript Dasar

Pesan error dan perilaku di sini sudah dicek dengan TypeScript 5.9 (`tsc --strict`) dan Node.js 22.

---

## Soal 1

a. **Salah.** Pemeriksaan terjadi sebelum dijalankan, oleh `tsc` atau editor. Saat berjalan,
   yang ada hanya JavaScript biasa.
b. **Benar.** Browser dan Node menjalankan JavaScript. (Beberapa alat seperti Vite atau versi
   Node terbaru melakukan penerjemahan ini secara otomatis, tapi tetap ada penerjemahan.)
c. **Salah.** Tipe sudah hilang saat program berjalan. Data API yang berbeda bentuk akan
   menyebabkan bug biasa, kecuali kamu memeriksanya sendiri (lihat topik berikutnya).

## Soal 2

Yang error: **b** dan **e**.

- b: `Type 'string' is not assignable to type 'number'`. Tipe `jumlah` ditebak `number` dari
  nilai awalnya.
- e: `Argument of type 'string' is not assignable to parameter of type 'number'`.

## Soal 3

```typescript
interface Mahasiswa {
  nim: string; // teks, karena tidak dihitung dan bisa diawali 0
  nama: string;
  ipk: number;
  aktif: boolean;
  email?: string;
}
```

## Soal 4

```typescript
type Peran = "admin" | "kasir" | "pelanggan";
```

`"Admin"` (huruf A besar) **error**: `Type '"Admin"' is not assignable to type 'Peran'. Did you
mean '"admin"'?`. Teks
dibandingkan persis, termasuk huruf besar-kecil. Salah ketik seperti ini di JavaScript biasa
baru ketahuan saat admin tidak bisa masuk.

## Soal 5

`toUpperCase` hanya ada di string. Karena `nilai` bisa berupa number, TypeScript menolak.

```typescript
function tampilkan(nilai: number | string): string {
  if (typeof nilai === "number") {
    return nilai.toFixed(2);
  }
  return nilai.toUpperCase();
}
```

## Soal 6

**Tidak ada error** dari pemeriksa. `any` mematikan pemeriksaan, jadi `data.harga` dianggap
boleh.

Saat dijalankan: `data.harga` adalah `undefined`, lalu `.toFixed` pada `undefined` menghasilkan
`TypeError: Cannot read properties of undefined (reading 'toFixed')`. Persis bug JavaScript
biasa, seolah TypeScript tidak ada.

## Soal 7

```tsx
interface TombolAksiProps {
  label: string;
  varian?: "utama" | "bahaya";
  onKlik: () => void;
}

function TombolAksi({ label, varian = "utama", onKlik }: TombolAksiProps) {
  return (
    <button className={`tombol tombol-${varian}`} onClick={onKlik}>
      {label}
    </button>
  );
}
```

## Soal 8

Contoh jawaban:

> TypeScript menangkap kesalahan seperti salah nama properti, tipe yang tertukar, atau data yang
> mungkin kosong saat kode ditulis, bukan saat pengguna menemukannya. Di tim, tipe juga berfungsi
> sebagai dokumentasi: kita langsung tahu fungsi menerima apa dan mengembalikan apa, dan editor
> bisa melengkapi kode. Batasannya, tipe hilang saat program berjalan, jadi data dari luar (API,
> form, database) tetap harus divalidasi. Pemakaian `any` juga bisa mematikan semua manfaatnya.
