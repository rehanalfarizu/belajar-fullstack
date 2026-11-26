# Kunci Bab 12. Menguji API

[Kembali ke materi](materi.md)

## Pemanasan

- `<=`: uji "boleh sampai habis" gagal, karena stok 3 dikurangi 3 sekarang dianggap tidak cukup. Inilah
  gunanya menguji **batas**.
- Tanpa `...buku`: uji "mengurangi stok" gagal, karena hasilnya hanya `{ stok: 1 }` tanpa `id` dan `judul`.

## Level 1

Lihat [`kunci-kode/01-denda.uji.mjs`](kunci-kode/01-denda.uji.mjs). Setiap uji menangkap versi tertentu:

| Uji | Versi yang tertangkap |
|---|---|
| `hitungDenda(21)` dan `hitungDenda(100, "dosen")` = 20000 | a (tanpa batas), e (batas hanya mahasiswa) |
| dosen 1500 | b (tarif dosen salah) |
| negatif = 0 | c (negatif menghasilkan denda negatif) |
| jenis tidak dikenal melempar | d (mengembalikan 0 diam-diam) |
| `1.5` melempar | f (bukan bilangan bulat diterima) |
| satu hari = 1000 | g (salah satu di batas bawah) |

Versi g hanya tertangkap uji `hitungDenda(1)`. Contoh klasik: bug paling sering muncul tepat di batas.

## Level 2

Lihat [`kunci-kode/02-katalog.uji.mjs`](kunci-kode/02-katalog.uji.mjs). Fungsi bantu `denganApi` membuat
app baru untuk setiap uji, dan selalu menutupnya walau uji gagal (`finally`). Versi f (memakai `id` dari
body) hanya tertangkap kalau uji mengirim `id` dan memeriksa bahwa `id` itu diabaikan.

## Level 3

Lihat [`kunci-kode/03-login.uji.mjs`](kunci-kode/03-login.uji.mjs).

| Versi | Celah | Kerugian |
|---|---|---|
| a | Pesan beda untuk email tidak dikenal | Penyerang bisa mendaftar semua email yang terdaftar, lalu menebak password-nya |
| b | Cookie tanpa HttpOnly | Satu celah XSS = token dicuri lewat `document.cookie` |
| c | Password kosong diterima | Siapa pun bisa login sebagai siapa pun |
| d | Seluruh objek pengguna dikirim | Password (atau hash-nya) bocor ke browser |
| e | Tanpa batas percobaan | Password bisa ditebak otomatis tanpa henti |
| f | Batas terlalu ketat (3) | Pengguna sah terkunci karena salah ketik |
| g | Hitungan tidak diatur ulang | Pengguna sah terkunci setelah beberapa kali salah ketik dalam beberapa hari |

Versi f dan g bukan celah keamanan, tapi bug yang membuat pengguna kesal. Uji juga melindungi pengalaman
pengguna.
