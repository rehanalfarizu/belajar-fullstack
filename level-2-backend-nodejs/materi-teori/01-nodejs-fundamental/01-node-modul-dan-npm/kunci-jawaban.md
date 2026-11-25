# Kunci Jawaban: Node.js, Modul, dan npm

Perilaku modul, `fs`, dan `process.env` sudah dicek dengan Node.js 22.

---

## Soal 1

a. Browser saja
b. Keduanya
c. Node saja
d. Browser saja
e. Node saja
f. **Keduanya**. `fetch` sudah tersedia bawaan di Node versi 18 ke atas.

## Soal 2

```text
15000
undefined
```

`BATAS` tidak dimasukkan ke `module.exports`, jadi tetap privat di dalam `diskon.js`. Objek
yang diterima `index.js` hanya berisi `diskonMember`.

## Soal 3

Tanpa `./`, Node menganggap `"hitung"` adalah modul bawaan atau paket di `node_modules`, bukan
file buatanmu. Perbaikan: `require("./hitung")`.

## Soal 4

a. `dependencies`
b. `devDependencies` (hanya untuk menjalankan ulang otomatis saat mengembangkan)
c. `dependencies`
d. `devDependencies`
e. `dependencies`

Aturannya: kalau aplikasi di server production butuh paket itu untuk berjalan, masukkan ke
`dependencies`.

## Soal 5

- **Masuk Git**: `package.json`, `package-lock.json`, `.env.example`, `src/index.js`.
- **Tidak masuk Git**: `node_modules/` (besar, bisa dibuat ulang) dan `.env` (berisi rahasia).

## Soal 6

`^4.21.2` artinya "minimal 4.21.2, boleh versi 4.x yang lebih baru, tapi tidak boleh naik ke
5.x". Versi **4.22.0** bisa terpasang, **5.1.0** tidak. Versi mayor baru (5.x) biasanya
membawa perubahan yang bisa merusak kode lama.

## Soal 7

Output: **`40001`**. Nilai dari `process.env` selalu **teks**. `"4000" + 1` adalah penggabungan
teks.

```javascript
const PORT = Number(process.env.PORT ?? 3000);
console.log(PORT + 1); // 4001
```

## Soal 8

Dua kemungkinan:

1. File tidak ada → error dengan `code` bernilai `"ENOENT"`.
2. Isi file bukan JSON yang valid → `SyntaxError` dari `JSON.parse`.

```javascript
async function bacaKonfigurasi() {
  try {
    const teks = await fs.readFile("konfigurasi.json", "utf8");
    return JSON.parse(teks);
  } catch (error) {
    console.error("Konfigurasi tidak terbaca, memakai bawaan:", error.message);
    return { tema: "terang" };
  }
}
```

Catat errornya (jangan ditelan diam-diam), lalu pakai nilai bawaan.
