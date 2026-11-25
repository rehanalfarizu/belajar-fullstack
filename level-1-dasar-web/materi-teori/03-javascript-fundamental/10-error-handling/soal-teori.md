# Soal Teori: Error Handling

Tebak di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Jenis kesalahan

Tentukan jenisnya (syntax, runtime, atau logic):

a. Total belanja selalu lebih besar 11% dari seharusnya karena pajak dihitung dua kali.
b. `const data = JSON.parse("bukan json");`
c. Kurung kurawal penutup fungsi lupa ditulis, dan program tidak bisa dijalankan sama sekali.
d. `const user = undefined; console.log(user.nama);`

## Soal 2: Nama error

Tebak nama error (`TypeError`, `ReferenceError`, `RangeError`, `SyntaxError`) untuk:

```javascript
null.panjang;          // a
hitungTotl();          // b (fungsi yang ada bernama hitungTotal)
new Array(-5);         // c
JSON.parse("{nama: 1}"); // d
```

## Soal 3: Alur `try/catch/finally`

```javascript
function proses(n) {
  try {
    console.log("mulai");
    if (n < 0) throw new Error("negatif");
    console.log("berhasil");
    return "ok";
  } catch (error) {
    console.log("tangkap:", error.message);
    return "gagal";
  } finally {
    console.log("selesai");
  }
}

console.log(proses(5));
console.log(proses(-1));
```

Tulis semua output secara berurutan.

## Soal 4: Error buatan sendiri

Tulis class `SaldoTidakCukupError` yang:

- Mewarisi `Error`.
- Menerima `saldo` dan `jumlah`, dengan pesan `"Saldo 50000 tidak cukup untuk menarik 80000"`.
- Punya `name` yang benar dan menyimpan `kekurangan` (selisihnya).

## Soal 5: Membedakan jenis error

```javascript
try {
  tarikTunai(akun, jumlah);
} catch (error) {
  console.log("Terjadi kesalahan");
}
```

Kenapa `catch` ini kurang baik? Tulis ulang supaya `SaldoTidakCukupError` menampilkan pesan
dengan kekurangannya, `TypeError` menampilkan "Input tidak valid", dan error lain dilempar ulang.

## Soal 6: `catch` kosong

Seorang teman menulis `try { simpanKeDatabase(data); } catch (e) {}` supaya "aplikasinya tidak
error". Jelaskan dua masalah dari cara ini.

## Soal 7: Async

```javascript
async function ambil() {
  throw new Error("server mati");
}

try {
  ambil();
} catch (error) {
  console.log("tertangkap:", error.message);
}
```

Apakah pesan "tertangkap" muncul? Kenapa? Perbaiki.

## Soal 8: Pesan untuk siapa

Untuk setiap situasi, tulis pesan yang ditampilkan ke **pengguna** dan informasi yang
dicatat untuk **developer**:

a. Pengguna mendaftar dengan email yang sudah dipakai akun lain.
b. Database tidak bisa dihubungi saat pengguna menyimpan pesanan.

## Soal 9: Throw teks

Kenapa `throw "Gagal menyimpan"` lebih buruk daripada `throw new Error("Gagal menyimpan")`?
