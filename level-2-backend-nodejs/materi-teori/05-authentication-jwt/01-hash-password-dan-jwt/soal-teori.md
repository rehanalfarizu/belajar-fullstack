# Soal Teori: Hash Password dan JWT

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Autentikasi atau otorisasi?

a. Mengecek apakah email dan password cocok
b. Mengecek apakah user boleh mengedit artikel milik orang lain
c. Mengecek apakah token JWT asli dan belum kedaluwarsa
d. Mengecek apakah user berperan admin sebelum membuka dashboard admin

## Soal 2: Hash atau enkripsi?

Jelaskan perbedaan keduanya, dan kenapa password harus di-hash, bukan dienkripsi.

## Soal 3: Perilaku bcrypt

```javascript
const a = await bcrypt.hash("kopi123", 10);
const b = await bcrypt.hash("kopi123", 10);
console.log(a === b);
console.log(await bcrypt.compare("kopi123", a));
console.log(await bcrypt.compare("kopi123", b));
```

Tebak ketiga output-nya dan jelaskan baris pertama.

## Soal 4: Kenapa bukan SHA-256?

Seorang teman menyimpan password dengan `sha256(password)`. Sebutkan dua kelemahannya
dibandingkan bcrypt.

## Soal 5: Isi JWT

a. Apakah orang yang mendapatkan token bisa membaca isi payload? Jelaskan.
b. Data apa saja yang **boleh** dan **tidak boleh** dimasukkan ke payload?
c. Seseorang mengubah payload tokennya dari `"peran": "kasir"` menjadi `"peran": "admin"`. Apa
   yang terjadi saat server memanggil `jwt.verify`?

## Soal 6: `decode` atau `verify`?

```javascript
const isi = jwt.decode(token);
if (isi.peran === "admin") {
  return hapusSemuaData();
}
```

Kenapa kode ini berbahaya?

## Soal 7: Pesan login

Mana yang lebih baik, dan kenapa?

- A: "Email tidak terdaftar" dan "Password salah" (pesan berbeda)
- B: "Email atau password salah" (pesan sama untuk keduanya)

## Soal 8: Status code

Tentukan status untuk setiap situasi di middleware:

a. Header `Authorization` tidak ada
b. Token sudah kedaluwarsa
c. Token valid, peran `kasir`, mencoba `DELETE /api/produk/3` (khusus admin)
d. Token valid, mencoba membaca pesanan milik orang lain

## Soal 9: IDOR

```javascript
app.get("/api/pesanan/:id", wajibLogin, async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM pesanan WHERE id = $1", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ pesan: "Tidak ditemukan" });
  res.json(rows[0]);
});
```

Endpoint ini sudah memakai `wajibLogin` dan parameterized query. Apa celahnya, dan bagaimana
memperbaikinya?

## Soal 10: Alur

Urutkan langkah login yang benar:

- A. Buat token dengan `jwt.sign({ sub: user.id, peran: user.peran })`
- B. Cari user berdasarkan email
- C. Balas 401 kalau user tidak ada
- D. Bandingkan password dengan `bcrypt.compare`
- E. Balas 401 kalau password tidak cocok
- F. Balas 200 dengan token
