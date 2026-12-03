# TypeScript

**ID `typescript` · Prasyarat `fungsi` dan `koleksi`**

TypeScript memeriksa hubungan tipe sebelum JavaScript dijalankan. Sebuah
tipe union menyatakan beberapa bentuk nilai yang boleh terjadi. Tipe
dapat menjelaskan apakah data sedang dimuat, berhasil dimuat, atau gagal.

```ts
type CatalogState =
  | { status: "loading" }
  | { status: "ready"; titles: string[] }
  | { status: "error"; message: string };

function describe(state: CatalogState): string {
  if (state.status === "ready") return `${state.titles.length} judul`;
  if (state.status === "error") return state.message;
  return "Memuat katalog";
}
```

Prediksi hasil untuk tiga nilai yang sesuai tipe dan jelaskan mengapa
kompiler baru mengizinkan akses `titles` setelah statusnya diperiksa.
Penyempitan tipe (*narrowing*) membantu kompiler menentukan bentuk nilai.
Data JSON dari jaringan tetap perlu diperiksa saat program berjalan.

1. Baca [dasar TypeScript](../../docs/programming/typescript/README.md).
2. Kerjakan [praktikum katalog produk](../../labs/programming/typescript/README.md).
3. Dari folder utama, jalankan `npm run validate:types`.
4. Buat uji kecil untuk data JSON salah bentuk. Jelaskan pemeriksaan apa
   yang harus terjadi sebelum data dapat dianggap memenuhi tipe.

Lulus ketika model mencakup keadaan normal dan gagal serta lolos
pemeriksaan tipe tanpa `any`. [Lanjut ke frontend](../05-frontend/README.md).
