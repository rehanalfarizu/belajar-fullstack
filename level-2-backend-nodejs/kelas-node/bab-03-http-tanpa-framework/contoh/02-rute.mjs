import http from "node:http";

const buku = [
  { id: 1, judul: "Laskar Pelangi" },
  { id: 2, judul: "Sapiens" },
];

function kirimJson(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/buku") {
    return kirimJson(res, 200, buku);
  }

  const cocok = url.pathname.match(/^\/buku\/(\d+)$/);
  if (req.method === "GET" && cocok) {
    const satu = buku.find((b) => b.id === Number(cocok[1]));
    return satu ? kirimJson(res, 200, satu) : kirimJson(res, 404, { error: "Buku tidak ditemukan" });
  }

  kirimJson(res, 404, { error: "Alamat tidak dikenal" });
});

server.listen(Number(process.env.PORT ?? 3000));
