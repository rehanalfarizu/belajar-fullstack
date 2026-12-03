# Kunci Bab 10. Autentikasi: Password, JWT, dan Cookie

[Kembali ke materi](materi.md)

## Pemanasan

JWT aman karena **tanda tangannya**, bukan karena isinya tersembunyi. Siapa pun bisa membaca isi, tapi
untuk membuat token dengan isi lain (misalnya `peran: "petugas"`), dibutuhkan `JWT_SECRET` yang hanya ada
di server. Karena itu `JWT_SECRET` harus panjang, acak, dan tidak pernah di-commit.

## Level 1

```js
export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await scryptAsync(password, salt, 64);
  return `${salt}:${hash.toString("hex")}`;
}

export async function cocokkanPassword(password, tersimpan) {
  const [salt, hashHex] = String(tersimpan).split(":");
  if (!salt || !hashHex || hashHex.length !== 128) return false;
  const hash = await scryptAsync(password, salt, 64);
  return timingSafeEqual(hash, Buffer.from(hashHex, "hex"));
}
```

Pemeriksaan panjang `128` penting: `timingSafeEqual` melempar error kalau kedua buffer beda panjang.
`String(tersimpan)` membuat `undefined` dan `null` menjadi teks biasa, bukan error.

## Level 2

Lihat [`kunci-kode/02-daftar-login.mjs`](kunci-kode/02-daftar-login.mjs). Hal yang diuji dan alasannya:

- `peran: "petugas"` dari body diabaikan, karena skema Zod tidak punya field `peran`. Tanpa itu, siapa pun
  bisa mendaftar sebagai petugas (*mass assignment*).
- Email diubah ke huruf kecil saat daftar **dan** saat login. Kalau tidak, `Sari@...` dan `sari@...` menjadi
  dua akun.
- `RETURNING id, email, nama, peran` memilih kolom satu per satu, sehingga hash tidak mungkin ikut terkirim.
- Login yang gagal tidak memasang cookie.

## Level 3

Lihat [`kunci-kode/03-sesi.mjs`](kunci-kode/03-sesi.mjs).

Kenapa memuat pengguna dari database di setiap request, padahal `peran` sudah ada di token? Karena token
berlaku 2 jam. Kalau petugas diturunkan menjadi anggota, atau akunnya dihapus karena disalahgunakan,
token lamanya tetap berisi `peran: "petugas"` sampai kedaluwarsa. Dengan membaca database, perubahan
langsung berlaku. Harganya satu query per request, dan itu murah.

`res.clearCookie("token")` mengirim cookie yang sama dengan tanggal kedaluwarsa 1970, sehingga browser
menghapusnya. Token itu sendiri sebenarnya masih sah sampai kedaluwarsa. Kalau butuh logout yang benar-benar
membatalkan token, simpan daftar token yang dicabut di database. Ini dibahas di Kelas Expert.
