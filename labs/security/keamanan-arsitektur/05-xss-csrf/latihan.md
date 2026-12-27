# Latihan 05 · Catatan dan asal permintaan

**Boleh dimulai setelah** `dom` dan `node-http`. Bagian A bisa dicoba setelah `fungsi`.

## Bagian A: `escapeHtml(text)`

| Karakter | Pengganti |
|---|---|
| `&` | `&amp;` |
| `<` | `&lt;` |
| `>` | `&gt;` |
| `"` | `&quot;` |
| `'` | `&#39;` |

`escapeHtml("a & b < c")` menghasilkan `"a &amp; b &lt; c"`.

## Bagian B: `renderNote({ author, text })`

Hasilnya `<li title="AUTHOR">TEXT</li>`. Amankan kedua nilai.

## Bagian C: `isTrustedRequest(method, origin, allowedOrigin)`

| Metode | `origin` | Hasil |
|---|---|---|
| `GET`, `HEAD`, `OPTIONS` | apa pun | `true` |
| lainnya | sama persis | `true` |
| lainnya | berbeda, `"null"`, atau `undefined` | `false` |

<details>
<summary>Petunjuk 1</summary>

Kalau mengganti satu per satu, pikirkan karakter mana yang harus pertama.

</details>

<details>
<summary>Petunjuk 2</summary>

`text.replace(/[&<>"']/g, fungsi)` memanggil `fungsi` untuk setiap karakter yang cocok,
sehingga hasilnya tidak diubah dua kali.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/05-xss-csrf.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 05
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Buat `catatan.html` berisi hasil `renderNote` untuk teks
`<img src=x onerror="alert('jalan')">`. Buka di browser sebelum dan sesudah perbaikan.
**Selesai kalau** kotak peringatan muncul pada versi pertama dan tidak muncul pada
versi kedua.
