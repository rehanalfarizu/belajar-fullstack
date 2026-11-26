// Alat bantu uji: menjalankan app Express di port acak, lalu mengirim request dengan fetch.
export async function jalankan(app) {
  const server = await new Promise((selesai) => {
    const s = app.listen(0, () => selesai(s));
  });
  const alamat = `http://127.0.0.1:${server.address().port}`;
  async function minta(metode, path, { body, headers = {} } = {}) {
    const respons = await fetch(alamat + path, {
      method: metode,
      headers: body === undefined ? headers : { "content-type": "application/json", ...headers },
      body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
    });
    const teks = await respons.text();
    let data = teks;
    try {
      data = teks ? JSON.parse(teks) : null;
    } catch {}
    return { status: respons.status, data, headers: respons.headers };
  }
  return {
    get: (p, o) => minta("GET", p, o),
    post: (p, o) => minta("POST", p, o),
    put: (p, o) => minta("PUT", p, o),
    patch: (p, o) => minta("PATCH", p, o),
    del: (p, o) => minta("DELETE", p, o),
    tutup: () => new Promise((r) => server.close(r)),
  };
}
