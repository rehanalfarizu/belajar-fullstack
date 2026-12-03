# Kunci Bab 3. HTTP Tanpa Framework

[Kembali ke materi](materi.md)

## Level 1

```js
function kirimJson(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

export function buatServer() {
  return http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/status") {
      return kirimJson(res, 200, { status: "ok", waktu: new Date().toISOString() });
    }
    kirimJson(res, 404, { error: "Alamat tidak dikenal" });
  });
}
```

Server dibuat tanpa `listen` supaya uji bisa menjalankannya di port acak. Pola "buat app di satu file,
nyalakan di file lain" dipakai sampai akhir kelas.

## Level 2

```js
export function buatServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (req.method !== "GET" || url.pathname !== "/buku") {
      return kirimJson(res, 404, { error: "Alamat tidak dikenal" });
    }
    const kategori = url.searchParams.get("kategori");
    if (kategori !== null && !KATEGORI.includes(kategori)) {
      return kirimJson(res, 400, { error: "Kategori tidak dikenal" });
    }
    let hasil = buku;
    if (kategori) hasil = hasil.filter((b) => b.kategori === kategori);
    if (url.searchParams.get("tersedia") === "1") hasil = hasil.filter((b) => b.stok > 0);
    kirimJson(res, 200, hasil);
  });
}
```

Menolak kategori yang tidak dikenal dengan 400 (bukan mengembalikan `[]`) memberi tahu pemanggil bahwa
**permintaannya** salah, misalnya salah ketik "fiksi".

## Level 3

```js
async function bacaJson(req) {
  let teks = "";
  for await (const potongan of req) {
    teks += potongan;
  }
  return JSON.parse(teks);
}

export function buatServer() {
  const catatan = [];
  return http.createServer(async (req, res) => {
    if (req.url !== "/catatan") return kirimJson(res, 404, { error: "Alamat tidak dikenal" });
    if (req.method === "GET") return kirimJson(res, 200, catatan);
    if (req.method !== "POST") return kirimJson(res, 404, { error: "Alamat tidak dikenal" });

    let body;
    try {
      body = await bacaJson(req);
    } catch {
      return kirimJson(res, 400, { error: "Body harus JSON" });
    }
    if (typeof body?.teks !== "string" || body.teks.trim() === "") {
      return kirimJson(res, 400, { error: "teks wajib diisi" });
    }
    const baru = { id: catatan.length + 1, teks: body.teks.trim() };
    catatan.push(baru);
    kirimJson(res, 201, baru);
  });
}
```

Body datang dalam potongan karena data dikirim lewat jaringan sedikit demi sedikit. File 5 MB tidak tiba
sekaligus. `req` adalah *stream*, dan `for await` membaca setiap potongan saat tiba. Express melakukan ini
untukmu dengan `express.json()`.
