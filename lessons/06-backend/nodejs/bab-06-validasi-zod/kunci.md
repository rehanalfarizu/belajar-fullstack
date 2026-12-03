# Kunci Bab 6. Validasi dengan Zod

[Kembali ke materi](materi.md)

## Level 1

```js
export const skemaAnggota = z.object({
  nama: z.string().trim().min(3, "nama minimal 3 huruf"),
  nim: z.string().regex(/^\d{2}\.\d{2}\.\d{4}$/, "format NIM salah"),
  prodi: z.enum(["Informatika", "Sistem Informasi", "Teknik Komputer"]),
  email: z.email().optional(),
});
```

Di *regular expression*, `^` dan `$` menandai awal dan akhir. Tanpa keduanya, `"22.11.00011"` lolos karena
**mengandung** pola yang benar. `\.` adalah titik sungguhan, karena `.` saja berarti "karakter apa pun".

## Level 2

Lihat [`kunci-kode/02-daftar.mjs`](kunci-kode/02-daftar.mjs). Dua hal yang perlu diperhatikan:

```js
const skemaUbah = skemaAnggota.partial().refine((d) => Object.keys(d).length > 0, "tidak ada yang diubah");
```

`.partial()` membuat semua field opsional tanpa menulis ulang aturannya, jadi aturan NIM cukup ditulis
sekali. `.refine(fungsi, pesan)` menambah aturan yang melibatkan seluruh objek. Path-nya kosong, jadi
`field` bernilai `""`.

Validasi (bentuk data benar) dan aturan bisnis (NIM belum dipakai) adalah dua hal berbeda. Zod hanya tahu
bentuk data. Keunikan NIM butuh data yang tersimpan, jadi diperiksa di rute dan dijawab 409, bukan 400.
Pada `PATCH`, pengecekan unik juga harus mengecualikan anggota itu sendiri (`a !== satu`).

## Level 3

Lihat [`kunci-kode/03-query.mjs`](kunci-kode/03-query.mjs). Aturan antar-field:

```js
.refine((q) => q.tahunMin === undefined || q.tahunMax === undefined || q.tahunMin <= q.tahunMax, {
  message: "tahunMin tidak boleh lebih besar dari tahunMax",
  path: ["tahunMin"],
});
```

`path` menentukan field mana yang disalahkan, supaya frontend bisa menampilkan pesannya di samping input
yang benar.

Bandingkan dengan kunci bab 4 Level 3: aturan yang sama sekarang terbaca sebagai daftar, bukan tumpukan
`if`. `validasiQuery` dan `validasiParams` hampir sama. Coba gabungkan jadi satu
`validasi({ body, query, params })`. Bentuk itu yang dipakai di proyek bab 14.
