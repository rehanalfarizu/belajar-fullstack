# Kunci Bab 5. Middleware dan Penanganan Error

[Kembali ke materi](materi.md)

## Pemanasan

- Penangan 404 di atas rute: **semua** alamat menjadi 404, karena middleware itu selalu mengirim response
  dan tidak pernah memanggil `next()`.
- Penangan error tanpa `next` (tiga parameter): Express menganggapnya middleware biasa `(req, res, next)`,
  jadi tidak dipanggil saat error. Error jatuh ke penangan bawaan Express yang mengirim halaman HTML.

## Level 1

```js
export class ErrorHttp extends Error {
  constructor(status, pesan) {
    super(pesan);
    this.status = status;
  }
}

app.use((req, res) => {
  res.status(404).json({ error: "Alamat tidak dikenal" });
});

app.use((err, req, res, next) => {
  if (err instanceof ErrorHttp) {
    return res.status(err.status).json({ error: err.message });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Body harus JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan di server" });
});
```

`super(pesan)` memanggil constructor `Error`, sehingga `message` dan *stack trace* terisi. 409 *Conflict*
dipakai saat permintaan sah tapi bertabrakan dengan keadaan data (stok habis, NIM sudah terdaftar).

## Level 2

```js
function wajibKunciApi(req, res, next) {
  const kunci = process.env.KUNCI_API ?? "kunci-latihan";
  if (req.get("x-api-key") !== kunci) {
    return res.status(401).json({ error: "Kunci API salah" });
  }
  next();
}

const admin = express.Router();
admin.use(wajibKunciApi);
admin.get("/statistik", (req, res) => res.json({ buku: 12, anggota: 6 }));
app.use("/admin", admin);
```

`req.get(nama)` membaca header tanpa peduli huruf besar-kecil. Di dalam router, path ditulis tanpa awalan
(`/statistik`), karena awalan `/admin` diberikan saat `app.use("/admin", admin)`.

## Level 3

```js
export function batasi({ maks, jendelaMs }) {
  const catatan = new Map();   // ip -> { jumlah, mulai }

  return (req, res, next) => {
    const sekarang = Date.now();
    let c = catatan.get(req.ip);
    if (!c || sekarang - c.mulai >= jendelaMs) {
      c = { jumlah: 0, mulai: sekarang };
      catatan.set(req.ip, c);
    }
    c.jumlah++;
    if (c.jumlah > maks) {
      const sisaDetik = Math.ceil((c.mulai + jendelaMs - sekarang) / 1000);
      res.set("Retry-After", String(sisaDetik));
      return res.status(429).json({ error: "Terlalu banyak permintaan" });
    }
    res.set("X-RateLimit-Remaining", String(maks - c.jumlah));
    next();
  };
}
```

`batasi` adalah **fungsi yang membuat middleware** (*factory*). `catatan` hidup di *closure* (Kelas
JavaScript bab 5), terpisah untuk setiap pemakaian `batasi(...)`.

Rute login paling perlu dibatasi karena menjadi sasaran *brute force*: menebak ribuan password secara
otomatis. Dengan 3 percobaan per detik (di aplikasi nyata misalnya 5 per 15 menit), menebak menjadi sangat
lambat.

Keterbatasan: `Map` ini hilang saat server restart dan tidak dibagi antar beberapa server. Di produksi
dipakai penyimpanan bersama seperti Redis (Kelas Expert). Map juga terus membesar. Untuk latihan ini
tidak masalah, tapi coba pikirkan cara membersihkan IP yang jendelanya sudah lewat.
