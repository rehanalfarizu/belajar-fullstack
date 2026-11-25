# Kunci Jawaban: Hash Password dan JWT

Perilaku `bcrypt` dan `jsonwebtoken` di sini sudah dicek langsung (bcrypt 6, jsonwebtoken 9).

---

## Soal 1

a. Autentikasi
b. Otorisasi
c. Autentikasi (memastikan identitas dari token)
d. Otorisasi

## Soal 2

Enkripsi bisa dibuka kembali dengan kunci; hash satu arah dan tidak bisa dihitung balik. Kalau
password dienkripsi dan kuncinya ikut bocor bersama database (misalnya ada di server yang sama),
semua password terbuka sekaligus. Server juga tidak pernah perlu tahu password asli; cukup
membandingkan hash dari password yang diketik dengan hash yang tersimpan.

## Soal 3

```text
false
true
true
```

Setiap `bcrypt.hash` memakai salt acak yang berbeda, jadi hasilnya berbeda walau password sama.
Salt itu tersimpan di dalam hash, sehingga `compare` tetap bisa memeriksa keduanya dengan benar.

## Soal 4

- **Tanpa salt**: password yang sama selalu menghasilkan hash yang sama. Penyerang bisa memakai
  tabel hash password populer yang sudah dihitung sebelumnya, dan langsung tahu user mana saja
  yang memakai password yang sama.
- **Terlalu cepat**: SHA-256 dirancang cepat, sehingga penyerang bisa mencoba miliaran tebakan
  per detik dengan GPU. bcrypt sengaja lambat dan lambatnya bisa diatur dengan cost.

## Soal 5

a. **Ya.** Header dan payload hanya dikodekan base64url, bukan dienkripsi. Siapa pun bisa
   mendekodenya, misalnya di situs jwt.io.
b. Boleh: id user (`sub`), peran, waktu kedaluwarsa, data non-rahasia yang dibutuhkan untuk
   otorisasi. Tidak boleh: password atau hash-nya, nomor KTP, nomor rekening, data pribadi yang
   sensitif.
c. `jwt.verify` melempar `JsonWebTokenError: invalid signature`. Tanda tangan dihitung dari
   header, payload, dan kunci rahasia. Payload berubah, tanda tangan tidak cocok, dan tanpa
   kunci rahasia penyerang tidak bisa membuat tanda tangan yang baru.

## Soal 6

`jwt.decode` hanya membaca isi **tanpa** memeriksa tanda tangan. Siapa pun bisa membuat token
palsu berisi `"peran": "admin"`, dan kode ini menerimanya. Untuk keputusan keamanan, selalu
`jwt.verify(token, process.env.JWT_SECRET)`.

## Soal 7

**B.** Pesan berbeda membocorkan informasi: penyerang bisa mencoba banyak email dan tahu mana
saja yang terdaftar, lalu memfokuskan serangan tebak password ke email itu. Pesan yang sama
tidak membocorkan apa-apa.

## Soal 8

a. **401**
b. **401**
c. **403**
d. **403** atau **404**. Banyak aplikasi memilih 404 supaya tidak membocorkan bahwa pesanan
   dengan id itu ada. Keduanya diterima asal konsisten; yang salah adalah membalas 200 dengan
   datanya.

## Soal 9

Celah **IDOR**: siapa pun yang sudah login bisa membaca pesanan **siapa saja** dengan
mengganti angka di URL. Login hanya membuktikan identitas, bukan kepemilikan.

```javascript
app.get("/api/pesanan/:id", wajibLogin, async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM pesanan WHERE id = $1 AND pelanggan_id = $2",
      [Number(req.params.id), req.user.id],
    );
    if (rows.length === 0) return res.status(404).json({ pesan: "Tidak ditemukan" });
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});
```

Perbaikan tambahan: `try/catch` + `next(error)`, dan `req.params.id` diubah ke angka.

## Soal 10

**B → C → D → E → A → F**.

Langkah C dan E memakai pesan yang sama ("Email atau password salah").
