# Kunci Jawaban: Error Handling

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

a. **Logic error**: tidak ada pesan, hasilnya saja yang salah.
b. **Runtime error** (`SyntaxError` saat `JSON.parse` dijalankan). Program kamu sendiri benar
   tulisannya, yang rusak adalah data yang diurai.
c. **Syntax error**: program tidak bisa dijalankan sama sekali.
d. **Runtime error** (`TypeError`).

## Soal 2

a. `TypeError`
b. `ReferenceError` (`hitungTotl is not defined`)
c. `RangeError` (`Invalid array length`)
d. `SyntaxError` (kunci JSON wajib memakai tanda kutip ganda)

## Soal 3

```text
mulai
berhasil
selesai
ok
mulai
tangkap: negatif
selesai
gagal
```

`finally` tetap dijalankan sebelum fungsi benar-benar keluar, walaupun `try` atau `catch` sudah
memakai `return`.

## Soal 4

```javascript
class SaldoTidakCukupError extends Error {
  constructor(saldo, jumlah) {
    super(`Saldo ${saldo} tidak cukup untuk menarik ${jumlah}`);
    this.name = "SaldoTidakCukupError";
    this.kekurangan = jumlah - saldo;
  }
}

const e = new SaldoTidakCukupError(50000, 80000);
console.log(e.message);     // Saldo 50000 tidak cukup untuk menarik 80000
console.log(e.kekurangan);  // 30000
console.log(e instanceof Error); // true
```

## Soal 5

Semua error diperlakukan sama. Pengguna tidak tahu harus berbuat apa, dan bug sungguhan
(misalnya salah ketik nama variabel) tersembunyi di balik "Terjadi kesalahan".

```javascript
try {
  tarikTunai(akun, jumlah);
} catch (error) {
  if (error instanceof SaldoTidakCukupError) {
    console.log(`Saldo kurang Rp${error.kekurangan}`);
  } else if (error instanceof TypeError) {
    console.log("Input tidak valid");
  } else {
    throw error;
  }
}
```

## Soal 6

- **Kegagalan tidak diketahui siapa pun.** Pengguna mengira datanya tersimpan, padahal tidak.
  Ini lebih buruk daripada error yang terlihat.
- **Tidak ada jejak untuk debugging.** Saat ada laporan "data saya hilang", tidak ada pesan,
  log, atau stack trace yang bisa dibaca.

Minimal: catat errornya (`console.error(e)`) dan beri tahu pengguna bahwa penyimpanan gagal.

## Soal 7

**Tidak muncul.** `ambil()` tanpa `await` langsung mengembalikan Promise yang gagal. Blok `try`
selesai tanpa ada error yang dilempar di dalamnya. Error terjadi di dalam Promise, dan karena tidak
ditangkap, Node menampilkan *unhandled rejection* lalu program berhenti.

```javascript
try {
  await ambil(); // di dalam fungsi async atau file .mjs
} catch (error) {
  console.log("tertangkap:", error.message);
}
```

Atau `ambil().catch((error) => console.log("tertangkap:", error.message));`.

## Soal 8

a.
- **Pengguna**: "Email ini sudah terdaftar. Silakan login atau gunakan email lain."
- **Developer**: jenis error (misalnya email duplikat), email yang dicoba, waktu, endpoint.
  Kalau datanya sensitif, catat seperlunya saja.

b.
- **Pengguna**: "Pesanan belum tersimpan karena gangguan sistem. Silakan coba lagi beberapa
  saat lagi." Jangan menyebut nama database atau detail koneksi.
- **Developer**: pesan error asli dari driver database, stack trace, waktu, dan id pengguna,
  supaya bisa dicek apakah servernya mati atau konfigurasinya salah.

## Soal 9

- Teks tidak punya `stack`, jadi tidak ada informasi di mana error terjadi.
- Tidak bisa dibedakan dengan `instanceof Error`, dan kode yang memeriksa `error.message`
  mendapat `undefined`.
- Library, framework (Express), dan alat pemantau error mengharapkan objek `Error`.
