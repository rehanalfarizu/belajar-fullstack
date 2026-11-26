import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end("Halo dari server perpustakaan");
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
